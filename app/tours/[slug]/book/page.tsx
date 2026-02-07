// app/tours/[slug]/book/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { api, auth } from "@/lib/api";
import {
  Calendar,
  Users,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  Loader2,
  CreditCard,
  Shield,
} from "lucide-react";

export default function TourBookingPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const departureId = searchParams.get("departure");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [tour, setTour] = useState<any>(null);
  const [departure, setDeparture] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [participants, setParticipants] = useState<any[]>([
    {
      full_name: "",
      age: 18,
      gender: "",
      id_proof_type: "Aadhar",
      id_proof_number: "",
      emergency_contact: "",
      medical_conditions: "",
      dietary_preferences: "",
      room_sharing_preference: "Double",
    },
  ]);

  const [formData, setFormData] = useState({
    special_requirements: "",
    payment_method: "ONLINE",
  });

  useEffect(() => {
    checkAuthAndLoadData();
  }, []);

  const checkAuthAndLoadData = async () => {
    try {
      // Check if user is authenticated
      if (!auth.checkAuth()) {
        router.push(
          `/login?redirect=/tours/${params.slug}/book${departureId ? `?departure=${departureId}` : ""}`,
        );
        return;
      }

      // Get current user
      const currentUser = api.getUser();
      setUser(currentUser);

      // Load tour data
      const tourData = await api.tours.getPackageBySlug(params.slug);
      setTour(tourData);

      // Load departure if specified
      if (departureId) {
        try {
          const departureData = await api.tours.getDepartureById(
            parseInt(departureId),
          );
          setDeparture(departureData);
        } catch (error) {
          console.error("Error loading departure:", error);
          // If departure not found, redirect to tour page
          router.push(`/tours/${params.slug}`);
        }
      }

      setLoading(false);
    } catch (error) {
      console.error("Error loading data:", error);
      setLoading(false);
    }
  };

  const updateParticipant = (index: number, field: string, value: any) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
  };

  const addParticipant = () => {
    if (participants.length >= (tour?.max_participants || 10)) {
      alert(`Maximum ${tour?.max_participants || 10} participants allowed`);
      return;
    }
    setParticipants([
      ...participants,
      {
        full_name: "",
        age: 18,
        gender: "",
        id_proof_type: "Aadhar",
        id_proof_number: "",
        emergency_contact: "",
        medical_conditions: "",
        dietary_preferences: "",
        room_sharing_preference: "Double",
      },
    ]);
  };

  const removeParticipant = (index: number) => {
    if (participants.length <= 1) {
      alert("At least one participant is required");
      return;
    }
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const calculateTotalPrice = () => {
    if (!tour) return 0;
    const pricePerPerson = tour.discounted_price || tour.base_price;
    return pricePerPerson * participants.length;
  };

  const validateForm = () => {
    const errors: string[] = [];

    // Validate participants
    participants.forEach((p, index) => {
      if (!p.full_name.trim()) {
        errors.push(`Participant ${index + 1}: Full name is required`);
      }
      if (!p.age || p.age < 1 || p.age > 100) {
        errors.push(`Participant ${index + 1}: Valid age (1-100) is required`);
      }
      if (p.age < 18 && !p.emergency_contact?.trim()) {
        errors.push(
          `Participant ${index + 1}: Emergency contact is required for minors`,
        );
      }
    });

    // Validate departure
    if (!departure) {
      errors.push("Please select a departure date");
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors = validateForm();
    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    setSubmitting(true);

    try {
      const bookingData = {
        tour_package_id: tour.id,
        departure_id: departure.id,
        total_participants: participants.length,
        participants_details: participants,
        special_requirements: formData.special_requirements,
        payment_method: formData.payment_method,
      };

      const result = await api.tours.createBooking(bookingData);

      alert("Booking created successfully! Redirecting to payment...");
      // Redirect to payment page or booking confirmation
      router.push(`/bookings/${result.id}/payment`);
    } catch (error: any) {
      console.error("Booking error:", error);
      alert(`Booking failed: ${error.message || "Unknown error"}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={`/tours/${params.slug}`}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Tour Details
          </Link>
          <h1 className="text-3xl font-black text-gray-900">Book Your Tour</h1>
          <p className="text-gray-600 mt-2">
            Complete the booking form to secure your spot
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Tour Summary */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Tour Details
                </h2>
                <div className="flex items-start gap-6">
                  <div className="relative h-24 w-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
                      alt={tour.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {tour.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{tour.duration_days} days</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        <span>
                          {tour.min_participants}-{tour.max_participants} people
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 text-lg font-bold text-gray-900">
                      ₹
                      {(
                        tour.discounted_price || tour.base_price
                      ).toLocaleString()}{" "}
                      per person
                    </div>
                  </div>
                </div>
              </div>

              {/* Departure Selection */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Departure Date
                </h2>
                {departure ? (
                  <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="text-green-600 h-5 w-5" />
                          <span className="font-bold text-gray-900">
                            {new Date(
                              departure.departure_date,
                            ).toLocaleDateString("en-IN", {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          Ends:{" "}
                          {new Date(departure.end_date).toLocaleDateString()} •
                          Available seats:{" "}
                          {departure.seats_available - departure.seats_booked}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDeparture(null)}
                        className="text-sm text-red-600 hover:text-red-800"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                    <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No departure selected</p>
                    <Link
                      href={`/tours/${params.slug}#departures`}
                      className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-bold"
                    >
                      Select Departure Date
                    </Link>
                  </div>
                )}
              </div>

              {/* Participants */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Participants ({participants.length})
                  </h2>
                  <button
                    type="button"
                    onClick={addParticipant}
                    className="text-indigo-600 hover:text-indigo-800 font-bold text-sm"
                  >
                    + Add Participant
                  </button>
                </div>

                <div className="space-y-6">
                  {participants.map((participant, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-900">
                          Participant {index + 1}
                        </h3>
                        {participants.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeParticipant(index)}
                            className="text-sm text-red-600 hover:text-red-800"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={participant.full_name}
                            onChange={(e) =>
                              updateParticipant(
                                index,
                                "full_name",
                                e.target.value,
                              )
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Age *
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="100"
                            required
                            value={participant.age}
                            onChange={(e) =>
                              updateParticipant(
                                index,
                                "age",
                                parseInt(e.target.value),
                              )
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gender
                          </label>
                          <select
                            value={participant.gender}
                            onChange={(e) =>
                              updateParticipant(index, "gender", e.target.value)
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          >
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Emergency Contact
                            {participant.age < 18 && " *"}
                          </label>
                          <input
                            type="tel"
                            value={participant.emergency_contact}
                            onChange={(e) =>
                              updateParticipant(
                                index,
                                "emergency_contact",
                                e.target.value,
                              )
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Medical Conditions / Dietary Preferences
                          </label>
                          <textarea
                            value={participant.medical_conditions}
                            onChange={(e) =>
                              updateParticipant(
                                index,
                                "medical_conditions",
                                e.target.value,
                              )
                            }
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                            placeholder="Any allergies, medical conditions, or dietary restrictions?"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Requirements */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Additional Information
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Requirements / Requests
                  </label>
                  <textarea
                    value={formData.special_requirements}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        special_requirements: e.target.value,
                      })
                    }
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="Any special requests or requirements for your tour?"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg hover:border-indigo-500 cursor-pointer">
                    <input
                      type="radio"
                      name="payment_method"
                      value="ONLINE"
                      checked={formData.payment_method === "ONLINE"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          payment_method: e.target.value,
                        })
                      }
                      className="h-4 w-4 text-indigo-600"
                    />
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <div className="flex-1">
                      <div className="font-bold text-gray-900">
                        Online Payment
                      </div>
                      <div className="text-sm text-gray-600">
                        Pay now with credit/debit card or UPI
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg hover:border-indigo-500 cursor-pointer">
                    <input
                      type="radio"
                      name="payment_method"
                      value="OFFLINE"
                      checked={formData.payment_method === "OFFLINE"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          payment_method: e.target.value,
                        })
                      }
                      className="h-4 w-4 text-indigo-600"
                    />
                    <Shield className="h-5 w-5 text-gray-400" />
                    <div className="flex-1">
                      <div className="font-bold text-gray-900">
                        Book Now, Pay Later
                      </div>
                      <div className="text-sm text-gray-600">
                        Reserve your spot and pay offline
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !departure}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Confirm Booking - ₹${calculateTotalPrice().toLocaleString()}`
                )}
              </button>
            </form>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Booking Summary
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tour Price</span>
                  <span>
                    ₹
                    {(
                      tour.discounted_price || tour.base_price
                    ).toLocaleString()}{" "}
                    × {participants.length}
                  </span>
                </div>

                {tour.discounted_price && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount</span>
                    <span className="text-green-600 font-bold">
                      -₹
                      {(
                        (tour.base_price - tour.discounted_price) *
                        participants.length
                      ).toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span>₹{calculateTotalPrice().toLocaleString()}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Includes all taxes and fees
                  </div>
                </div>
              </div>

              {/* Important Information */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3">
                  <Shield className="inline h-4 w-4 mr-1" />
                  Important Information
                </h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Free cancellation up to 30 days before departure</li>
                  <li>• 50% refund for cancellation 15-30 days before</li>
                  <li>• No refund within 14 days of departure</li>
                  <li>• All participants must carry valid ID proof</li>
                  <li>• Minimum age: {tour.min_participants} years</li>
                </ul>
              </div>
            </div>

            {/* Need Help */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">Need Help?</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <p>Contact our support team for assistance:</p>
                <div className="font-bold">📞 +91 98765 43210</div>
                <div className="font-bold">✉️ tours@sysctsinc.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
