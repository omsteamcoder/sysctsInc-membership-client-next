// app/tours/destinations/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import {
  MapPin,
  Calendar,
  Users,
  Star,
  Compass,
  Mountain,
  Waves,
  Trees,
  Building2,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

export const revalidate = 3600;

export async function generateStaticParams() {
  const destinations = await api.tours.getAllDestinations({ is_active: true });
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destinations = await api.tours.getAllDestinations({ is_active: true });
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    notFound();
  }

  const tours = await api.tours.getAllPackages({
    destination_slug: slug,
    is_active: true,
    limit: 12,
  });

  const getIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("hill") || lowerName.includes("mountain"))
      return <Mountain size={24} />;
    if (lowerName.includes("forest") || lowerName.includes("jungle"))
      return <Trees size={24} />;
    if (lowerName.includes("beach") || lowerName.includes("sea"))
      return <Waves size={24} />;
    if (lowerName.includes("city") || lowerName.includes("metro"))
      return <Building2 size={24} />;
    return <Compass size={24} />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20 z-10" />
        <Image
          src={`${process.env.NEXT_PUBLIC_IMG_URL}${destination.image_url}`}
          alt={destination.name}
          fill
          className="object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl text-white">
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/tours/destinations"
                className="text-white/80 hover:text-white flex items-center gap-1"
              >
                <ArrowLeft size={18} /> All Destinations
              </Link>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                {getIcon(destination.name)}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black">
                {destination.name}
              </h1>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span className="text-xl">{destination.state}, India</span>
              </div>
              {destination.is_popular && (
                <span className="bg-yellow-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Popular
                </span>
              )}
            </div>

            <p className="text-xl text-gray-200 mb-8">
              {destination.description ||
                "Explore amazing tours and experiences in this beautiful destination."}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tours in this Destination */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">
                Tours in {destination.name}
              </h2>
              <p className="text-gray-600 mt-2">
                {tours.length} amazing tours available
              </p>
            </div>
            <Link
              href="/tours"
              className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-2"
            >
              View all tours <ChevronRight size={18} />
            </Link>
          </div>

          {tours.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl">
              <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-6">
                <Compass size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                No tours found
              </h3>
              <p className="text-gray-500 mb-6">
                We don't have any tours for this destination yet.
              </p>
              <Link
                href="/tours"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold"
              >
                Browse All Tours
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.map((tour) => (
                <Link
                  key={tour.id}
                  href={`/tours/${tour.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-indigo-300">
                    <div className="relative aspect-video">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
                        alt={tour.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg">
                        <span className="text-sm font-bold text-gray-900">
                          {tour.duration_days}D/{tour.duration_nights}N
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">
                          {tour.name}
                        </h3>
                        {tour.reviews && tour.reviews.length > 0 && (
                          <div className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg">
                            <Star size={14} fill="currentColor" />
                            <span className="text-sm font-bold">
                              <span>{tour.reviews?.length ?? 0} reviews</span>
                            </span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {tour.short_description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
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
                        </div>
                        <span className="text-sm font-bold text-indigo-600">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Other Destinations */}
        {destinations.length > 1 && (
          <div className="mt-16">
            <h3 className="text-2xl font-black text-gray-900 mb-6">
              Explore Other Destinations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations
                .filter((d) => d.slug !== slug)
                .slice(0, 3)
                .map((otherDest) => (
                  <Link
                    key={otherDest.id}
                    href={`/tours/destinations/${otherDest.slug}`}
                    className="group"
                  >
                    <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[3/2]">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_IMG_URL}${otherDest.image_url}`}
                        alt={otherDest.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h4 className="text-xl font-black mb-1">
                          {otherDest.name}
                        </h4>
                        <p className="text-sm text-gray-200">
                          {otherDest.state}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
