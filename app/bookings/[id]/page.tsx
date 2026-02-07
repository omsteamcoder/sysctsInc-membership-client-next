// app/bookings/[id]/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import { tourUtils } from "@/lib/api";
import {
  Calendar,
  MapPin,
  Users,
  User,
  CreditCard,
  FileText,
  Download,
  Printer,
  Share2,
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

export default function BookingDetailPage() {
  const params = useParams();
  const bookingId = params.id as string;
  
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<any>(null);
  const [tour, setTour] = useState<any>(null);
  const [departure, setDeparture] = useState<any>(null);

  useEffect(() => {
    loadBookingDetails();
  }, [bookingId]);

  const loadBookingDetails = async () => {
    try {
      const bookingData = await api.tours.getBookingById(parseInt(bookingId));
      setBooking(bookingData);
      
      // Load tour details
      if (bookingData.tour_package_id) {
        const tourData = await api.tours.getPackageById(bookingData.tour_package_id);
        setTour(tourData);
      }
      
      // Load departure details
      if (bookingData.departure_id) {
        const departureData = await api.tours.getDepartureById(bookingData.departure_id);
        setDeparture(departureData);
      }
    } catch (error) {
      console.error("Error loading booking details:", error);
    } finally {
      setLoading(false);
    }
  };

  const printBooking = () => {
    window.print();
  };

  const shareBooking = () => {
    if (navigator.share) {
      navigator.share({
        title: `Booking Confirmation: ${booking.tour_name}`,
        text: `Check out my booking for ${booking.tour_name}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Booking link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-700 mb-2">
            Booking not found
          </h2>
          <Link
            href="/my-bookings"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold"
          >
            View All Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 print:hidden">
          <Link
            href="/my-bookings"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to My Bookings
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900">
                Booking Details
              </h1>
              <p className="text-gray-600 mt-2">
                Reference: <span className="font-bold">{booking.booking_reference}</span>
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={printBooking}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Printer className="h-4 w-4" />
                Print
              </button>
              <button
                onClick={shareBooking}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Status Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6 print:shadow-none print:border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600">Booking Status</div>
                  <div className={`mt-2 font-bold ${tourUtils.getBookingStatusColor(booking.booking_status)} px-3 py-1 rounded-full inline-block`}>
                    {booking.booking_status}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600">Payment Status</div>
                  <div className={`mt-2 font-bold ${booking.payment_status === "COMPLETED" ? "text-green-600" : "text-yellow-600"}`}>
                    {booking.payment_status}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600">Total Amount</div>
                  <div className="mt-2 text-xl font-black text-gray-900">
                    ₹{booking.final_amount?.toLocaleString()}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600">Participants</div>
                  <div className="mt-2 text-xl font-black text-gray-900">
                    {booking.total_participants}
                  </div>
                </div>
              </div>
            </div>

            {/* Tour Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 print:shadow-none print:border">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Tour Information
              </h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-48 flex-shrink-0">
                  <div className="relative h-48 md:h-full rounded-xl overflow-hidden">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour?.main_image}`}
                      alt={tour?.name || "Tour"}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {tour?.name || booking.tour_name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Departure</div>
                        <div className="font-medium">
                          {new Date(booking.departure_date || departure?.departure_date).toLocaleDateString("en-IN", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="text-sm text-gray-600">Duration</div>
                        <div className="font-medium">
                          {tour?.duration_days} days / {tour?.duration_nights} nights
                        </div>
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/tours/${tour?.slug}`}
                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold"
                  >
                    View Tour Details
                  </Link>
                </div>
              </div>
            </div>

            {/* Participants */}
            <div className="bg-white rounded-2xl shadow-lg p-6 print:shadow-none print:border">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Participants ({booking.total_participants})
              </h2>
              <div className="space-y-4">
                {booking.participants_details?.map((participant: any, index: number) => (
                  <div key={index} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-900">
                        Participant {index + 1}: {participant.full_name}
                      </h4>
                      <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                        {participant.age} years
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Gender:</span>
                        <span className="ml-2 font-medium">{participant.gender || "Not specified"}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">ID Proof:</span>
                        <span className="ml-2 font-medium">
                          {participant.id_proof_type} - {participant.id_proof_number}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-600">Emergency Contact:</span>
                        <span className="ml-2 font-medium">{participant.emergency_contact || "Not specified"}</span>
                      </div>
                      {participant.medical_conditions && (
                        <div className="col-span-2">
                          <span className="text-gray-600">Medical/Dietary:</span>
                          <span className="ml-2 font-medium">{participant.medical_conditions}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 print:shadow-none print:border">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Payment Details
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-gray-200 pb-3">
                  <span className="text-gray-600">Package Price (per person)</span>
                  <span>₹{booking.package_price_per_person?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-3">
                  <span className="text-gray-600">Total Participants</span>
                  <span>{booking.total_participants}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-3">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{booking.total_amount?.toLocaleString()}</span>
                </div>
                {booking.discount_amount > 0 && (
                  <div className="flex justify-between border-b border-gray-200 pb-3">
                    <span className="text-green-600">Discount</span>
                    <span className="text-green-600 font-bold">
                      -₹{booking.discount_amount?.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-3">
                  <span className="text-lg font-bold text-gray-900">Final Amount</span>
                  <span className="text-2xl font-black text-indigo-600">
                    ₹{booking.final_amount?.toLocaleString()}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mt-2">
                  Payment Method: {booking.payment_method || "Not specified"}
                  {booking.payment_id && ` (ID: ${booking.payment_id})`}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 print:hidden">
            {/* Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold">
                  <Download className="h-5 w-5" />
                  Download Invoice
                </button>
                <button className="w-full flex items-center justify-center gap-2 border-2 border-gray-300 hover:border-indigo-500 text-gray-700 hover:text-indigo-700 py-3 rounded-lg font-bold">
                  <FileText className="h-5 w-5" />
                  View Itinerary
                </button>
                {booking.booking_status === "CONFIRMED" && (
                  <button className="w-full flex items-center justify-center gap-2 border-2 border-red-300 hover:border-red-500 text-red-600 hover:text-red-700 py-3 rounded-lg font-bold">
                    <XCircle className="h-5 w-5" />
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Important Dates
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600">Booking Date</div>
                  <div className="font-medium">
                    {new Date(booking.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Departure Date</div>
                  <div className="font-medium">
                    {new Date(booking.departure_date || departure?.departure_date).toLocaleDateString()}
                  </div>
                </div>
                {departure?.cut_off_days && (
                  <div>
                    <div className="text-sm text-gray-600">Cancellation Deadline</div>
                    <div className="font-medium">
                      {new Date(
                        new Date(departure.departure_date).setDate(
                          new Date(departure.departure_date).getDate() - departure.cut_off_days
                        )
                      ).toLocaleDateString()}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Support */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Need Help?
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>Contact our support team for assistance:</p>
                <div className="font-bold">📞 +91 98765 43210</div>
                <div className="font-bold">✉️ support@sysctsinc.com</div>
                <div className="text-xs text-gray-500 mt-3">
                  Reference your booking ID: {booking.booking_reference}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}