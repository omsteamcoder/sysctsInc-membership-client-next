// components/tour/TourGallery.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface TourGalleryProps {
  mainImage: string;
  gallery: string[];
  tourName: string;
}

export default function TourGallery({ mainImage, gallery, tourName }: TourGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const allImages = [mainImage, ...(gallery || [])].filter(Boolean);

  const openLightbox = (image: string, index: number) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
    setSelectedImage(allImages[currentIndex]);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
    setSelectedImage(allImages[currentIndex]);
  };

  if (allImages.length === 0) {
    return null;
  }

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Main Image */}
        <div className="md:col-span-2 md:row-span-2">
          <button
            onClick={() => openLightbox(mainImage, 0)}
            className="relative w-full h-80 md:h-full rounded-2xl overflow-hidden group"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_IMG_URL}${mainImage}`}
              alt={tourName}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        </div>

        {/* Gallery Images */}
        {gallery?.slice(0, 4).map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(image, index + 1)}
            className="relative h-40 rounded-xl overflow-hidden group"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_IMG_URL}${image}`}
              alt={`${tourName} - Gallery ${index + 1}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            {index === 3 && gallery.length > 4 && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  +{gallery.length - 3} more
                </span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
          >
            <X size={32} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft size={48} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight size={48} />
          </button>

          <div className="relative w-full h-full max-w-7xl mx-auto px-4 flex items-center justify-center">
            <div className="relative w-full h-4/5">
              <Image
                src={`${process.env.NEXT_PUBLIC_IMG_URL}${selectedImage}`}
                alt={tourName}
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-0 right-0">
            <div className="flex justify-center gap-2">
              {allImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setSelectedImage(image);
                  }}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 ${currentIndex === index ? "border-white" : "border-transparent"}`}
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_IMG_URL}${image}`}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-white text-lg">
            {currentIndex + 1} / {allImages.length}
          </div>
        </div>
      )}
    </>
  );
}