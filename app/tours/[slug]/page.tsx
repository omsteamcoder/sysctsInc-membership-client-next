// app/tours/[slug]/page.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import {
  Calendar,
  MapPin,
  Users,
  Star,
  Shield,
  CheckCircle,
  XCircle,
  Share2,
  Heart,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ChevronDown,
  Navigation,
  Home,
  Utensils,
  Car,
  Globe,
  Sunrise,
  Camera,
  BookOpen,
  MessageCircle,
  Award,
  BadgeCheck,
} from "lucide-react";

export const revalidate = 3600;

export async function generateStaticParams() {
  const tours = await api.tours.getAllPackages({
    is_active: true,
    limit: 50,
  });

  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

// Helper function to parse itinerary
const parseItinerary = (tour: any) => {
  let itineraryDays = [];

  // Check multiple sources
  if (tour.itinerary_days && tour.itinerary_days.length > 0) {
    itineraryDays = tour.itinerary_days;
  } else if (tour.itinerary && Array.isArray(tour.itinerary)) {
    itineraryDays = tour.itinerary;
  } else if (tour.detailed_description) {
    // Fallback: Create from description
    itineraryDays = [
      {
        day_number: 1,
        title: "Tour Overview",
        description: tour.detailed_description,
        activities: ["Full tour experience"],
      },
    ];
  }

  return itineraryDays;
};

// Gallery component
const Gallery = ({ gallery = [] }: { gallery: string[] }) => {
  if (gallery.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Camera className="text-indigo-600" size={24} />
        Photo Gallery
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.slice(0, 4).map((img, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_IMG_URL}${img}`}
              alt={`Gallery ${index + 1}`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const tour = await api.tours.getPackageBySlug(slug);

  if (!tour || !tour.is_active) {
    notFound();
  }

  const itineraryDays = parseItinerary(tour);
  const currentUser = api.getUser();
  console.log("Current user:", currentUser);
  const isEligible = currentUser ? await api.auth.canBookTours() : false;
  const upcomingDepartures =
    tour.departures
      ?.filter((d) => d.is_active && new Date(d.departure_date) > new Date())
      .slice(0, 5) || [];

  // Calculate discount percentage
  const discountPercent = tour.discounted_price
    ? Math.round(
        ((tour.base_price - tour.discounted_price) / tour.base_price) * 100,
      )
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Improved Design */}
      <div className="relative overflow-hidden">
        {/* Background Image with Gradient */}
        <div className="absolute inset-0">
          <Image
            src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
            alt={tour.name}
            fill
            priority
            className="object-cover"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pt-12 md:pb-24 lg:pt-16 lg:pb-32">
            {/* Breadcrumb Navigation */}
            <nav className="mb-6 md:mb-8">
              <ol className="flex items-center flex-wrap text-sm text-white/80">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li className="mx-2">/</li>
                <li>
                  <Link
                    href="/tours"
                    className="hover:text-white transition-colors"
                  >
                    Tours
                  </Link>
                </li>
                <li className="mx-2">/</li>
                <li>
                  <Link
                    href={`/tours/categories/${tour.category_slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {tour.category_name}
                  </Link>
                </li>
                <li className="mx-2">/</li>
                <li className="text-white font-medium truncate max-w-[200px] md:max-w-none">
                  {tour.name}
                </li>
              </ol>
            </nav>

            {/* Tour Title and Badges */}
            <div className="mb-6 md:mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {tour.is_featured && (
                  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    <Award size={14} />
                    Featured
                  </span>
                )}
                {tour.is_best_seller && (
                  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    <BadgeCheck size={14} />
                    Bestseller
                  </span>
                )}
                {tour.discounted_price && (
                  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    🔥 {discountPercent}% OFF
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
                {tour.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-white/90">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-yellow-300" />
                  <span className="font-medium">
                    {tour.destinations?.map((d) => d.name).join(", ") ||
                      "Multiple destinations"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-yellow-300" />
                  <span className="font-medium">
                    {tour.duration_days} Days • {tour.duration_nights} Nights
                  </span>
                </div>
                {tour.difficulty_level && (
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      tour.difficulty_level === "Easy"
                        ? "bg-green-500/90"
                        : tour.difficulty_level === "Moderate"
                          ? "bg-yellow-500/90"
                          : "bg-red-500/90"
                    }`}
                  >
                    {tour.difficulty_level}
                  </div>
                )}
              </div>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">
                  {tour.duration_days}
                </div>
                <div className="text-sm text-white/80">Days</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">
                  {tour.duration_nights}
                </div>
                <div className="text-sm text-white/80">Nights</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">
                  {tour.min_participants}
                  {tour.max_participants ? `-${tour.max_participants}` : "+"}
                </div>
                <div className="text-sm text-white/80">People</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-black text-white">
                  {tour.reviews?.length || 0}
                </div>
                <div className="text-sm text-white/80">Reviews</div>
              </div>
            </div>

            {/* Price & CTA Section */}
            <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    {tour.discounted_price ? (
                      <>
                        <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white">
                          ₹{tour.discounted_price.toLocaleString()}
                        </div>
                        <div className="flex flex-col">
                          <div className="text-xl text-gray-300 line-through">
                            ₹{tour.base_price.toLocaleString()}
                          </div>
                          <div className="text-lg font-bold text-green-300">
                            Save ₹
                            {(
                              tour.base_price - tour.discounted_price
                            ).toLocaleString()}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white">
                        ₹{tour.base_price.toLocaleString()}
                      </div>
                    )}
                  </div>
                  <div className="text-white/80 text-sm md:text-base">
                    <span className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-400" />
                      All inclusive package • Best price guaranteed
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  {isEligible ? (
                    <>
                      {upcomingDepartures.length > 0 ? (
                        <Link
                          href={`/tours/${tour.slug}/book?departure=${upcomingDepartures[0].id}`}
                          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                        >
                          <BookOpen size={20} />
                          Book Now
                        </Link>
                      ) : (
                        <button
                          disabled
                          className="bg-gray-600 text-white px-8 py-4 rounded-xl font-bold text-lg cursor-not-allowed opacity-80"
                        >
                          No Dates Available
                        </button>
                      )}
                      <button className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white/10 px-6 py-4 rounded-xl font-bold transition-all duration-300">
                        <Share2 size={20} />
                        Share
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Login to Book
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content with Better Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                    <BookOpen size={24} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                    Tour Overview
                  </h2>
                </div>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  <p className="text-lg">
                    {tour.detailed_description || tour.short_description}
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights Section */}
            {tour.highlights?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                      <Award size={24} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                      Tour Highlights
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tour.highlights.map((highlight: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 hover:border-indigo-200 transition-colors"
                      >
                        <CheckCircle
                          className="text-green-600 mt-1 flex-shrink-0"
                          size={20}
                        />
                        <span className="text-gray-800 font-medium">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary Section with Accordion */}
            {itineraryDays.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                      <Calendar size={24} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                      Daily Itinerary
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {itineraryDays.map((day: any, index: number) => (
                      <div
                        key={day.id || index}
                        className="border border-gray-200 rounded-xl overflow-hidden hover:border-indigo-300 transition-colors"
                      >
                        <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-b border-gray-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-full text-sm font-bold">
                                  {day.day_number || index + 1}
                                </span>
                                {day.title || `Day ${index + 1}`}
                              </h3>
                              <div className="flex flex-wrap items-center gap-3 mt-2">
                                {day.accommodation_type && (
                                  <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-lg">
                                    <Home size={14} />
                                    {day.accommodation_type}
                                  </span>
                                )}
                                {day.meal_plan && (
                                  <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-lg">
                                    <Utensils size={14} />
                                    {day.meal_plan}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ChevronDown
                              size={20}
                              className="text-gray-400 transition-transform"
                            />
                          </div>
                        </div>
                        <div className="p-6">
                          <p className="text-gray-700 mb-4 leading-relaxed">
                            {day.description}
                          </p>

                          {day.activities &&
                            day.activities.length > 0 &&
                            Array.isArray(day.activities) && (
                              <div className="mb-4">
                                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                  <Navigation size={16} />
                                  Activities
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                  {day.activities.map(
                                    (activity: string, idx: number) => (
                                      <span
                                        key={idx}
                                        className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium"
                                      >
                                        <CheckCircle size={14} />
                                        {activity}
                                      </span>
                                    ),
                                  )}
                                </div>
                              </div>
                            )}

                          {day.distance_covered && (
                            <div className="mb-4">
                              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                <Car size={16} />
                                Distance Covered
                              </h4>
                              <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm font-medium">
                                {day.distance_covered}
                              </span>
                            </div>
                          )}

                          {/* Images if available */}
                          {day.images && day.images.length > 0 && (
                            <div className="mt-6">
                              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <Camera size={16} />
                                Day Images
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {day.images
                                  .slice(0, 2)
                                  .map((image: any, idx: number) => (
                                    <div
                                      key={idx}
                                      className="relative aspect-video rounded-lg overflow-hidden"
                                    >
                                      <Image
                                        src={`${process.env.NEXT_PUBLIC_IMG_URL}${
                                          image.url || image
                                        }`}
                                        alt={`Day ${day.day_number} Image ${
                                          idx + 1
                                        }`}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                  ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Gallery Section */}
            {tour.gallery && tour.gallery.length > 0 && (
              <Gallery gallery={tour.gallery} />
            )}

            {/* Reviews Section */}
            {tour.reviews && tour.reviews.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                        <MessageCircle size={24} />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                        Traveler Reviews
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star
                          size={20}
                          className="text-yellow-500 fill-yellow-500"
                        />
                        <span className="text-2xl font-black text-gray-900">
                          4.8
                        </span>
                      </div>
                      <span className="text-gray-500">
                        ({tour.reviews.length} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {tour.reviews.slice(0, 4).map((review: any) => (
                      <div
                        key={review.id}
                        className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-purple-200 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-gray-900">
                              {review.user_name}
                            </h4>
                            <div className="flex items-center gap-1 mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={16}
                                  className={
                                    i < review.rating
                                      ? "text-yellow-500 fill-yellow-500"
                                      : "text-gray-300"
                                  }
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-700 line-clamp-3">
                          {review.review}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Booking Sidebar */}
          <div className="space-y-6">
            {/* Booking Widget - Sticky */}
            <div className="sticky top-6 space-y-6">
              {/* Quick Booking Card */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-black text-gray-900 mb-4">
                    Ready to Book?
                  </h3>

                  {/* Price Display */}
                  <div className="mb-6">
                    <div className="flex items-end gap-2 mb-2">
                      {tour.discounted_price ? (
                        <>
                          <span className="text-3xl font-black text-gray-900">
                            ₹{tour.discounted_price.toLocaleString()}
                          </span>
                          <span className="text-lg text-gray-400 line-through">
                            ₹{tour.base_price.toLocaleString()}
                          </span>
                          <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-1 rounded">
                            -{discountPercent}%
                          </span>
                        </>
                      ) : (
                        <span className="text-3xl font-black text-gray-900">
                          ₹{tour.base_price.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600">
                      per person • All inclusive • Free cancellation
                    </div>
                  </div>

                  {/* Departure Dates */}
                  {upcomingDepartures.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Calendar size={18} />
                        Select Date
                      </h4>
                      <div className="space-y-3">
                        {upcomingDepartures.map((departure: any) => (
                          <div
                            key={departure.id}
                            className="border border-gray-300 rounded-xl p-4 hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer group"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="font-bold text-gray-900">
                                  {new Date(
                                    departure.departure_date,
                                  ).toLocaleDateString("en-IN", {
                                    weekday: "short",
                                    day: "numeric",
                                    month: "short",
                                  })}
                                </div>
                                <div className="text-sm text-gray-600">
                                  Ends{" "}
                                  {new Date(
                                    departure.end_date,
                                  ).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                  })}
                                </div>
                              </div>
                              <span
                                className={`px-3 py-1 text-xs font-bold rounded-full ${
                                  departure.seats_available > 5
                                    ? "bg-green-100 text-green-800"
                                    : departure.seats_available > 0
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-red-100 text-red-800"
                                }`}
                              >
                                {departure.seats_available} left
                              </span>
                            </div>
                            <Link
                              href={`/tours/${tour.slug}/book?departure=${departure.id}`}
                              className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-center py-3 rounded-lg font-bold transition-all transform group-hover:scale-[1.02]"
                            >
                              Book This Date
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Facts */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-bold text-gray-900">
                        {tour.duration_days}d / {tour.duration_nights}n
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Difficulty</span>
                      <span className="font-bold text-gray-900">
                        {tour.difficulty_level}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Group Size</span>
                      <span className="font-bold text-gray-900">
                        {tour.min_participants}-{tour.max_participants || 20}{" "}
                        people
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Age Range</span>
                      <span className="font-bold text-gray-900">18-60 yrs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Includes/Excludes Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-black text-gray-900 mb-4">
                    What's Included
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {tour.includes?.map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-700"
                      >
                        <CheckCircle
                          className="text-green-600 mt-1 flex-shrink-0"
                          size={18}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-xl font-black text-gray-900 mb-4">
                    What's Not Included
                  </h3>
                  <ul className="space-y-3">
                    {tour.excludes?.map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-700"
                      >
                        <XCircle
                          className="text-red-500 mt-1 flex-shrink-0"
                          size={18}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Support Card */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 p-6">
                <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                  <MessageCircle className="text-indigo-600" />
                  Need Help?
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Phone size={20} className="text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Call us</div>
                      <div className="text-gray-700">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Mail size={20} className="text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Email us</div>
                      <div className="text-gray-700">tours@sysctsinc.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Clock size={20} className="text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Support</div>
                      <div className="text-gray-700">9 AM - 7 PM, Daily</div>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-6 bg-white text-indigo-600 hover:bg-indigo-50 border border-indigo-200 py-3 rounded-lg font-bold transition-colors">
                  Send Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Mobile CTA - Only shows on mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl p-4 z-50">
        <div className="flex items-center justify-between">
          <div>
            {tour.discounted_price ? (
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-gray-900">
                  ₹{tour.discounted_price.toLocaleString()}
                </span>
                <span className="text-gray-400 line-through">
                  ₹{tour.base_price.toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="text-xl font-black text-gray-900">
                ₹{tour.base_price.toLocaleString()}
              </span>
            )}
            <div className="text-xs text-gray-500">per person</div>
          </div>
          {isEligible && upcomingDepartures.length > 0 ? (
            <Link
              href={`/tours/${tour.slug}/book?departure=${upcomingDepartures[0].id}`}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
            >
              Book Now
            </Link>
          ) : (
            <Link
              href="/login"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
            >
              Login to Book
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
