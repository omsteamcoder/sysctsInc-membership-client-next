
export const dynamic = "force-dynamic";

// app/tours/categories/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import {
  ArrowLeft,
  Filter,
  Star,
  MapPin,
  Calendar,
  Users,
  TrendingUp,
} from "lucide-react";

 
export async function generateStaticParams() {
  try {
    const categories = await api.tours.getAllCategories(true);

    return categories.map((category) => ({
      slug: category.slug,
    }));
  } catch (err) {
    console.error("Build error (categories):", err);
    return []; // prevent crash
  }
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const categories = await api.tours.getAllCategories(true);
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const tours = await api.tours.getAllPackages({
    category_slug: params.slug,
    is_active: true,
  });



  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20 z-10" />
        <Image
          src={`${process.env.NEXT_PUBLIC_IMG_URL}${category.image_url}`}
          alt={category.name}
          fill
          className="object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl text-white">
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/tours/categories"
                className="text-white/80 hover:text-white flex items-center gap-1"
              >
                <ArrowLeft size={18} /> All Categories
              </Link>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              {category.name}
            </h1>
            <p className="text-xl text-gray-200 mb-8">{category.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="font-bold">{tours.length}</span> tours
                available
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                Order:{" "}
                <span className="font-bold">#{category.display_order}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tours */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900">
              Available Tours
            </h2>
            <p className="text-gray-600 mt-2">
              {tours.length} amazing {category.name.toLowerCase()} tours
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={18} /> Filter
            </button>
          </div>
        </div>

        {tours.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-6">
              <TrendingUp size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No tours found
            </h3>
            <p className="text-gray-500 mb-6">
              We don't have any tours in this category yet.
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
              <div
                key={tour.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
              >
                <div className="relative aspect-video">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
                    alt={tour.name}
                    fill
                    className="object-cover"
                  />
                  {tour.is_featured && (
                    <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Featured
                    </div>
                  )}
                  {tour.is_best_seller && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Bestseller
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {tour.name}
                    </h3>
                    {tour.reviews &&
                      tour.reviews.length > 0 &&
                      tour.reviews[0] && (
                        <div className="flex items-center gap-1">
                          <Star
                            size={14}
                            className="text-yellow-500 fill-yellow-500"
                          />
                          <span className="text-sm font-bold">
                            {tour.reviews[0].rating}
                          </span>
                        </div>
                      )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>
                        {tour.duration_days}d/{tour.duration_nights}n
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{tour.min_participants}+</span>
                    </div>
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
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="text-indigo-600 hover:text-indigo-800 font-bold text-sm"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Other Categories */}
        {categories.length > 1 && (
          <div className="mt-16">
            <h3 className="text-2xl font-black text-gray-900 mb-6">
              Explore Other Categories
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories
                .filter((c) => c.slug !== params.slug)
                .slice(0, 4)
                .map((otherCategory) => (
                  <Link
                    key={otherCategory.id}
                    href={`/tours/categories/${otherCategory.slug}`}
                    className="bg-gray-50 hover:bg-gray-100 rounded-xl p-4 transition-colors"
                  >
                    <div className="font-bold text-gray-900 mb-1">
                      {otherCategory.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {otherCategory.display_order} tours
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
