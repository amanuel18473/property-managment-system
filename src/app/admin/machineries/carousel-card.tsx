// components/image-carousel.tsx
"use client";

import React, { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageWithFallback from "@/components/shared/image-with-fallback";

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

interface ImageCarouselProps {
  images: string[];
  alt: string;
}

export function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative group rounded-md overflow-hidden">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img, idx) => (
            <div key={idx} className="min-w-0 flex-[0_0_100%]">
              <ImageWithFallback
                src={img}
                alt={alt}
                width={320}
                height={180}
                className="w-full h-48 object-cover transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <ChevronLeft size={20} className="text-gray-700" />
      </button>

      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi?.scrollNext()}
      >
        <ChevronRight size={20} className="text-gray-700" />
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
        <div className="flex space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={cn(
                "w-2.5 h-2.5 rounded-full",
                idx === selectedIndex ? "bg-yellow-500" : "bg-gray-300"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
