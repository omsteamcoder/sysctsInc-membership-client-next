// app/my-bookings/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { api, auth } from "@/lib/api";
import { tourUtils } from "@/lib/api";
import {
  Calendar,
  MapPin,
  Users,
  CreditCard,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Loader2,
  ExternalLink,
} from "lucide-react";

export default function MyBookingsPage() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    status: "",
    limit: 10,
    offset: 0,
  });

  useEffect(() => {
    loadBookings();
  }, [filters]);

  const loadBookings = async () => {
    try {
      if (!auth.checkAuth()) {
        // Handle not authenticated
        return;
      }
      
      const data = await api.tours.getUserBookings(filters);
      setBookings(data);
    } catch (error) {
      console.error("Error loading bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
      PENDING: {
        color: "bg-yellow-100 text-yellow-800",
        icon: Clock,
        label: "Pending",
      },
      CONFIRMED: {
        color: "bg-green-100 text-green-800",
        icon: CheckCircle,
        label: "Confirmed",
      },
      COMPLETED: {
        color: "bg-blue-100 text-blue-800",
        icon: CheckCircle,
        label: "Completed",
      },
      CANCELLED: {
        color: "bg-red-100 text-red-800",
        icon: XCircle,
        label: "Cancelled",
      },
      REFUNDED: {
        color: "bg-gray-100 text-gray-800",
        icon: CreditCard,
        label: "Refunded",
      },
    };

    const config = statusConfig[status] || {
      color: "bg-gray-100 text-gray-800",
      icon: Clock,
      label: status,
    };

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${config.color}`}>
        <config.icon className="h-3 w-3" />
        {config.label}
      </span>
    );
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
          <h1 className="text-3xl font-black text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-2">
            Manage and track all your tour bookings
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-700">Filter by:</span>
              </div>
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">All Status</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600">
              {bookings.length} booking{bookings.length !== 1 ? "s" : ""} found
            </div>
          </div>
        </div>

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-20 h-20 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Calendar className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No bookings yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start your adventure by booking your first tour!
            </p>
            <Link
              href="/tours"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold"
            >
              Browse Tours
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Tour Image */}
                    <div className="md:w-48 flex-shrink-0">
                      <div className="relative h-48 md:h-full rounded-xl overflow-hidden">
                        <Image
                          src={`${process.env.NEXT_PUBLIC_IMG_URL}${booking.tour_image || booking.tour?.main_image}`}
                          alt={booking.tour_name || "Tour"}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          {getStatusBadge(booking.booking_status)}
                        </div>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                            <span className="font-medium text-indigo-600">
                              {booking.booking_reference}
                            </span>
                            <span>•</span>
                            <span>
                              {new Date(booking.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {booking.tour_name}
                          </h3>
                          
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {new Date(booking.departure_date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{booking.total_participants} participants</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{booking.tour_destinations || "Multiple destinations"}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 text-sm">
                            <div className="font-medium text-gray-700">
                              Payment: <span className={booking.payment_status === "COMPLETED" ? "text-green-600" : "text-yellow-600"}>
                                {booking.payment_status}
                              </span>
                            </div>
                            <span>•</span>
                            <div className="font-medium text-gray-700">
                              Method: {booking.payment_method || "Not specified"}
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-black text-gray-900 mb-2">
                            ₹{booking.final_amount?.toLocaleString() || booking.total_amount?.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            Total amount
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100">
                        <Link
                          href={`/bookings/${booking.id}`}
                          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold"
                        >
                          View Details
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        
                        {booking.booking_status === "CONFIRMED" && (
                          <>
                            <button className="text-green-600 hover:text-green-800 font-bold text-sm">
                              Download Itinerary
                            </button>
                            <button className="text-red-600 hover:text-red-800 font-bold text-sm">
                              Request Cancellation
                            </button>
                          </>
                        )}
                        
                        {booking.payment_status === "PENDING" && (
                          <Link
                            href={`/bookings/${booking.id}/payment`}
                            className="ml-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm"
                          >
                            Complete Payment
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {bookings.length > 0 && (
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setFilters({...filters, offset: Math.max(0, filters.offset - filters.limit)})}
              disabled={filters.offset === 0}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>
            <div className="text-sm text-gray-600">
              Showing {filters.offset + 1} to {Math.min(filters.offset + filters.limit, bookings.length)} of {bookings.length}
            </div>
            <button
              onClick={() => setFilters({...filters, offset: filters.offset + filters.limit})}
              disabled={filters.offset + filters.limit >= bookings.length}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}