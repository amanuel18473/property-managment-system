"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import ImageWithFallback from "./shared/image-with-fallback";
import Link from "next/link";
import { Property } from "../types/property.type";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import clsx from "clsx";
import { toast } from "sonner";
import { handleApiError } from "@/lib/handleApiError";
import { useAddToBookmark, useRemoveFromBookmark } from "@/hooks/useBookmark";
import { useBookmarkToggle } from "@/hooks/useBookmarkToggle";

interface PropertyCardProps {
  item: Property;
  variant?: "grid" | "list";
}

export default function PropertyCard({
  item,
  variant = "grid",
}: PropertyCardProps) {
  const { toggleBookmark, isBookmarkedState } = useBookmarkToggle({
    type: "Property",
    id: item.id,
    initialBookmarked: item.isBookmarked,
  });

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    containScroll: 'trimSnaps',
    dragFree: false
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [isFocused, setIsFocused] = useState(false);

  // Ensure imageUrls is always an array and extract URLs
  const images = Array.isArray(item.imageUrls)
    ? item.imageUrls.map((img) => (typeof img === "string" ? img : img.url))
    : ["/placeholder.jpg"];
  const hasMultipleImages = images.length > 1;

  // Auto-scroll effect only when focused
  useEffect(() => {
    if (!emblaApi || !hasMultipleImages || !isFocused) return;

    const autoplay = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 3000);

    return () => clearInterval(autoplay);
  }, [emblaApi, hasMultipleImages, isFocused]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  // Bookmark functionality
  useEffect(() => {
    const bookmarks = JSON.parse(
      localStorage?.getItem("bookmarkedProperties") || "[]"
    );
    setIsBookmarked(bookmarks.includes(item.id));
  }, [item.id]);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    const bookmarks = JSON.parse(
      localStorage?.getItem("bookmarkedProperties") || "[]"
    );

    if (isBookmarked) {
      const updatedBookmarks = bookmarks.filter(
        (id: string | number) => id !== item.id
      );
      localStorage.setItem(
        "bookmarkedProperties",
        JSON.stringify(updatedBookmarks)
      );
    } else {
      bookmarks.push(item.id);
      localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarks));
    }
    setIsBookmarked(!isBookmarked);
  };

  const categoryName = typeof item.category === 'object' && item.category !== null 
    ? item.category.name 
    : "Unknown";

  // Handle image load
  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set([...prev, index]));
  };

  return (
    <Card
      className={`${
        variant === "list" ? "flex-none w-[300px]" : ""
      } rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg p-0 cursor-pointer`}
    >
      <div 
        className="relative h-[300px] overflow-hidden group"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onMouseEnter={() => setIsFocused(true)}
        onMouseLeave={() => setIsFocused(false)}
        tabIndex={0}
      >
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {images.map((img, index) => (
              <div key={index} className="relative flex-[0_0_100%] min-w-0">
                <div className="relative h-[300px] w-full">
                  <ImageWithFallback
                    src={img}
                    alt={`${typeof item.name === 'string' ? item.name : 'Property'} - Image ${index + 1}`}
                    fill
                    className={`object-cover transition-opacity duration-300 ${
                      loadedImages.has(index) ? "opacity-100" : "opacity-0"
                    }`}
                    fallbackSrc="/placeholder.jpg"
                    priority={index === 0}
                    loading={index === 0 ? "eager" : "lazy"}
                    onLoad={() => handleImageLoad(index)}
                  />
                  {!loadedImages.has(index) && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {hasMultipleImages && (
          <div className="absolute inset-0 flex items-center justify-between p-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                scrollPrev();
              }}
              disabled={!canScrollPrev}
              className={clsx(
                "p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
                isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                !canScrollPrev && "opacity-50 cursor-not-allowed"
              )}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                scrollNext();
              }}
              disabled={!canScrollNext}
              className={clsx(
                "p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
                isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                !canScrollNext && "opacity-50 cursor-not-allowed"
              )}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Dots Indicator */}
        {hasMultipleImages && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  emblaApi?.scrollTo(index);
                }}
                className={clsx(
                  "w-2 h-2 rounded-full transition-all",
                  selectedIndex === index
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                  selectedIndex === index 
                    ? "bg-white scale-125" 
                    : "bg-white/50 hover:bg-white/75",
                  isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Status Badge */}
        <span
          className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${
            item.status === "Sell" ? "bg-[#00157F]" : "bg-orange-500"
          }`}
        >
          {item.status.toUpperCase()}
        </span>

        {/* Bookmark Button */}
        <button
          className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          onClick={toggleBookmark}
        >
          <svg
            className={`w-4 h-4 ${
              isBookmarkedState
                ? "text-orange-500 fill-current"
                : "text-gray-400 fill-current hover:text-orange-500"
            } transition-colors`}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>
      </div>

      <CardContent className="px-5 pb-5 pt-0 -mt-4">
        <div className="flex items-start justify-between">
          <h2 className="text-base font-semibold text-card-title line-clamp-1">
            {item.name}
          </h2>
        </div>

        <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
          ETB {item.price}
          {item.status === "Rent" && <span>/Month</span>}
        </div>
        <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
          {categoryName}
        </div>

        {/* <div className="flex items-center gap-2 text-xs text-gray-600">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-1">
            {variant === 'list' ? `${item.address}, ${item.city}` : item.location}
          </span>
        </div> */}

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 text-xs text-gray-700">
            <span className="flex items-center gap-1">
              📐 {item.squareArea} sq.m
              {typeof item.squareArea === "number" ? " sq.m" : ""}
            </span>
            <>
              <span className="flex items-center gap-1">
                🛏 {item.rooms?.bathRooms}
              </span>
              <span className="flex items-center gap-1">
                🛁 {item.rooms?.bedRooms}
              </span>
            </>
          </div>

          <div className="pt-1">
            <Link
              className="text-xs px-3 py-1 text-primary-yellow border border-primary-yellow rounded-full shadow hover:bg-primary-yellow hover:text-white transition-all"
              href={`/property/${item.id}`}
            >
              View Details
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
