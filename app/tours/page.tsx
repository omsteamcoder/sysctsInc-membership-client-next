// app/tours/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Users,
  Star,
  ChevronRight,
  Clock,
  TrendingUp,
} from "lucide-react";

// Revalidate every hour
export const revalidate = 3600;

export default async function ToursPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const search = searchParams.search as string;
  const category = searchParams.category as string;
  const destination = searchParams.destination as string;
  const priceMin = searchParams.price_min
    ? Number(searchParams.price_min)
    : undefined;
  const priceMax = searchParams.price_max
    ? Number(searchParams.price_max)
    : undefined;
  const duration = searchParams.duration as string;

  // Fetch tours with filters
  const tours = await api.tours.getAllPackages({
    search,
    category_slug: category,
    destination_slug: destination,
    min_price: priceMin,
    max_price: priceMax,
    ...(duration && {
      duration_min: duration === "short" ? 1 : 4,
      duration_max: duration === "long" ? 30 : 3,
    }),
    is_active: true,
    limit: 12,
  });

  // Fetch categories and destinations for filters
  const categories = await api.tours.getAllCategories(true);
  const destinations = await api.tours.getAllDestinations({
    is_active: true,
    limit: 10,
  });

  // Get featured tours for hero section
  const featuredTours = tours.filter((tour) => tour.is_featured).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Discover Amazing <span className="text-yellow-300">Tours</span>
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto mb-8">
              Explore breathtaking destinations with expert guides. Adventure,
              culture, and unforgettable memories await.
            </p>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto bg-white rounded-2xl p-2 shadow-2xl">
              <form className="flex flex-col md:flex-row gap-2">
                <div className="flex-1">
                  <div className="relative">
                    <Search
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      name="search"
                      placeholder="Search tours, destinations, activities..."
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
                      defaultValue={search}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold transition-colors"
                >
                  Search Tours
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Tours */}
      {featuredTours.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">
                Featured Tours
              </h2>
              <p className="text-gray-600 mt-2">
                Handpicked experiences for unforgettable adventures
              </p>
            </div>
            <Link
              href="/tours?featured=true"
              className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-2"
            >
              View all featured <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <FeaturedTourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                  <Filter size={20} className="text-gray-400" />
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.slice(0, 5).map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
                      >
                        <input
                          type="radio"
                          name="category"
                          value={category.slug}
                          defaultChecked={
                            category.slug === searchParams.category
                          }
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="text-gray-700">{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3">Price Range</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <input
                        type="number"
                        name="price_min"
                        placeholder="Min"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                        defaultValue={searchParams.price_min}
                      />
                      <span className="text-gray-400">to</span>
                      <input
                        type="number"
                        name="price_max"
                        placeholder="Max"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                        defaultValue={searchParams.price_max}
                      />
                    </div>
                  </div>
                </div>

                {/* Duration */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3">Duration</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: "short", label: "1-3 Days" },
                      { value: "medium", label: "4-7 Days" },
                      { value: "long", label: "8+ Days" },
                    ].map((durationOption) => (
                      <label
                        key={durationOption.value}
                        className="flex-1 min-w-[120px]"
                      >
                        <input
                          type="radio"
                          name="duration"
                          value={durationOption.value}
                          defaultChecked={durationOption.value === duration}
                          className="sr-only peer"
                        />
                        <div className="text-center px-4 py-3 border border-gray-300 rounded-lg peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-700 cursor-pointer hover:border-gray-400 transition-colors">
                          {durationOption.label}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold transition-colors"
                >
                  Apply Filters
                </button>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <h4 className="font-bold text-gray-700 mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Available Tours</span>
                    <span className="font-bold text-gray-900">
                      {tours.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Destinations</span>
                    <span className="font-bold text-gray-900">
                      {destinations.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Categories</span>
                    <span className="font-bold text-gray-900">
                      {categories.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tours Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900">All Tours</h2>
                <p className="text-gray-600 mt-2">
                  {tours.length} amazing tours waiting for you
                </p>
              </div>

              <div className="flex items-center gap-4">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                  <option value="popular">Most Popular</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </div>

            {tours.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
                <Search size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-gray-700 mb-2">
                  No tours found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or search terms
                </p>
                <Link
                  href="/tours"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  Clear Filters
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            )}

            {/* Popular Destinations */}
            {destinations.length > 0 && (
              <div className="mt-16">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-3xl font-black text-gray-900">
                      Popular Destinations
                    </h2>
                    <p className="text-gray-600 mt-2">
                      Explore these amazing places
                    </p>
                  </div>
                  <Link
                    href="/tours/destinations"
                    className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-2"
                  >
                    View all <ChevronRight size={18} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {destinations.slice(0, 6).map((destination) => (
                    <DestinationCard
                      key={destination.id}
                      destination={destination}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Tour Card Component
function TourCard({ tour }: { tour: any }) {
  return (
    <Link href={`/tours/${tour.slug}`} className="group">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-indigo-300">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
            alt={tour.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            {tour.is_featured && (
              <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                Featured
              </span>
            )}
            {tour.is_best_seller && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                Bestseller
              </span>
            )}
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg">
            <span className="text-sm font-bold text-gray-900">
              {tour.duration_days}D/{tour.duration_nights}N
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors line-clamp-1">
                {tour.name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <MapPin size={14} />
                <span>
                  {tour.destinations
                    ?.slice(0, 2)
                    .map((d: any) => d.name)
                    .join(", ") || "Multiple destinations"}
                </span>
              </div>
            </div>
            {tour.reviews?.length > 0 && (
              <div className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold">
                  {tour.reviews[0].rating || 4.5}
                </span>
              </div>
            )}
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {tour.short_description ||
              tour.detailed_description?.substring(0, 100)}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              {tour.discounted_price ? (
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-gray-900">
                    ₹{tour.discounted_price.toLocaleString()}
                  </span>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{tour.base_price.toLocaleString()}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-black text-gray-900">
                  ₹{tour.base_price.toLocaleString()}
                </span>
              )}
              <div className="text-xs text-gray-500">per person</div>
            </div>
            <span className="flex items-center gap-1 text-sm font-bold text-indigo-600">
              View Details <ChevronRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// Featured Tour Card Component
function FeaturedTourCard({ tour }: { tour: any }) {
  return (
    <Link href={`/tours/${tour.slug}`} className="group">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl h-96">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <Image
          src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
          alt={tour.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 p-8 text-white">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp size={20} className="text-yellow-300" />
            <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              Featured
            </span>
          </div>
          <h3 className="text-2xl font-black mb-2 group-hover:text-yellow-300 transition-colors">
            {tour.name}
          </h3>
          <p className="text-gray-200 mb-4 line-clamp-2">
            {tour.short_description}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span className="text-sm">{tour.duration_days} days</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span className="text-sm">
                  {tour.destinations?.length || 1} destinations
                </span>
              </div>
            </div>
            <div className="text-2xl font-black text-yellow-300">
              ₹
              {tour.discounted_price
                ? tour.discounted_price.toLocaleString()
                : tour.base_price.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// Destination Card Component
function DestinationCard({ destination }: { destination: any }) {
  console.log("Destination Card:", destination);
  return (
    <Link href={`/tours/destinations/${destination.slug}`} className="group">
      <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[3/2]">
        <Image
          src={`${process.env.NEXT_PUBLIC_IMG_URL}${destination.image_url}`}
          alt={destination.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black mb-1">{destination.name}</h3>
              <p className="text-sm text-gray-200">{destination.state}</p>
            </div>
            <ChevronRight
              size={20}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </div>
          {destination.is_popular && (
            <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              Popular
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
