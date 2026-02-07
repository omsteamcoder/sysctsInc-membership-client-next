// app/tours/destinations/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import {
  MapPin,
  Globe,
  Mountain,
  Trees,
  Wind,
  Waves,
  Building2,
  Sunrise,
} from "lucide-react";

export const revalidate = 3600;

export default async function DestinationsPage() {
  const destinations = await api.tours.getAllDestinations({ is_active: true });
  const popularDestinations = destinations
    .filter((d) => d.is_popular)
    .slice(0, 6);

  const getIcon = (destination: any) => {
    const name = destination.name.toLowerCase();
    if (name.includes("hill") || name.includes("mountain"))
      return <Mountain size={24} />;
    if (name.includes("forest") || name.includes("jungle"))
      return <Trees size={24} />;
    if (name.includes("beach") || name.includes("sea"))
      return <Waves size={24} />;
    if (name.includes("desert")) return <Wind size={24} />;
    if (name.includes("city") || name.includes("metro"))
      return <Building2 size={24} />;
    return <Globe size={24} />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Globe size={36} />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Destinations
            </h1>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
              Explore breathtaking destinations across India. From snow-capped
              mountains to golden beaches, discover where your next adventure
              awaits.
            </p>
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      {popularDestinations.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              Most Popular
            </h2>
            <p className="text-gray-600">Top destinations travelers love</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularDestinations.map((destination) => (
              <Link
                key={destination.id}
                href={`/tours/destinations/${destination.slug}`}
                className="group"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_IMG_URL}${destination.image_url}`}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="flex items-center gap-3 mb-3">
                      {getIcon(destination)}
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        Popular
                      </span>
                    </div>
                    <h3 className="text-2xl font-black mb-2">
                      {destination.name}
                    </h3>
                    <div className="flex items-center gap-2 text-emerald-200">
                      <MapPin size={16} />
                      <span>{destination.state}</span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-4">
                      <p className="text-sm text-gray-200 line-clamp-2">
                        {destination.description ||
                          "Explore amazing tours in this destination"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All Destinations */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            All Destinations
          </h2>
          <p className="text-gray-600">Browse all our amazing destinations</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              href={`/tours/destinations/${destination.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-emerald-300">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_IMG_URL}${destination.image_url}`}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {destination.is_popular && (
                    <div className="absolute top-4 right-4">
                      <div className="bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
                        Popular
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {destination.name}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                        <MapPin size={14} />
                        <span>{destination.state}</span>
                      </div>
                    </div>
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                      {getIcon(destination)}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {destination.description ||
                      "Discover amazing tours in this destination"}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-emerald-600 font-bold">
                      Explore Tours
                    </span>
                    <span className="text-gray-400">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Sunrise size={64} className="mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-8">
            Browse our curated tours and start planning your dream vacation
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tours"
              className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Browse Tours
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Get Expert Advice
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
