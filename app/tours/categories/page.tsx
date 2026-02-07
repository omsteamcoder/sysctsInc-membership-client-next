// app/tours/categories/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import {
  Layers,
  Star,
  ArrowRight,
  Compass,
  Mountain,
  Ship,
  Tent,
  Globe,
  MapPin,
} from "lucide-react";

export const revalidate = 3600;

export default async function TourCategoriesPage() {
  const categories = await api.tours.getAllCategories(true);
  const featuredTours = await api.tours.getAllPackages({
    is_featured: true,
    is_active: true,
    limit: 6,
  });

  const getIcon = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes("adventure") || name.includes("trek"))
      return <Mountain size={24} />;
    if (name.includes("beach") || name.includes("sea"))
      return <Ship size={24} />;
    if (name.includes("camp") || name.includes("wild"))
      return <Tent size={24} />;
    if (name.includes("cultural") || name.includes("heritage"))
      return <Compass size={24} />;
    return <Globe size={24} />;
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Layers size={36} />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Tour Categories
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover tours tailored to your interests. From thrilling
              adventures to relaxing getaways, find your perfect travel
              experience.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/tours/categories/${category.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-blue-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_IMG_URL}${category.image_url}`}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                        {getIcon(category.name)}
                      </div>
                      <h3 className="text-xl font-black text-white">
                        {category.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200 text-sm">
                        {category.display_order} tours available
                      </span>
                      <ArrowRight
                        size={20}
                        className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {category.description ||
                      "Explore amazing tours in this category"}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold">
                      View Tours
                    </span>
                    <span className="text-sm text-gray-500">
                      Order: #{category.display_order}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Tours */}
        {featuredTours.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900">
                  Featured Tours
                </h2>
                <p className="text-gray-600 mt-2">
                  Popular tours across categories
                </p>
              </div>
              <Link
                href="/tours?featured=true"
                className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-2"
              >
                View all <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTours.map((tour) => (
                <div
                  key={tour.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_IMG_URL}${tour.main_image}`}
                      alt={tour.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <MapPin size={14} />
                      <span>{tour.category_name}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                      {tour.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {tour.short_description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black text-gray-900">
                        ₹{tour.base_price.toLocaleString()}
                      </span>
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="text-blue-600 hover:text-blue-800 font-bold text-sm flex items-center gap-1"
                      >
                        Details <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Contact our travel experts for personalized recommendations and
            custom tour packages.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/tours"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Browse All Tours
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
