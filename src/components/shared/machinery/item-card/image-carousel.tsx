import React, { useState, useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageWithFallback from "../../image-with-fallback";

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

interface ImageCarouselProps {
  images: {
    url: string;
    publicId: string;
  }[];
  alt: string;
}

export function MachineryImageCarousel({ images, alt }: ImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplayInterval = useRef<NodeJS.Timeout | null>(null);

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

  const startAutoplay = () => {
    if (!emblaApi || autoplayInterval.current) return;
    autoplayInterval.current = setInterval(() => {
      emblaApi.scrollNext();
    }, 2000);
  };

  const stopAutoplay = () => {
    if (autoplayInterval.current) {
      clearInterval(autoplayInterval.current);
      autoplayInterval.current = null;
    }
  };

  return (
    <div
      className="relative group"
      onMouseEnter={startAutoplay}
      onMouseLeave={stopAutoplay}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img, idx) => (
            <div key={idx} className="w-full flex-none h-60 object-cover">
              <ImageWithFallback
                src={img.url}
                alt={alt}
                width={1000}
                height={1000}
                className="w-full h-70 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-primary-yellow text-black rounded-full shadow-lg p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi && emblaApi.scrollPrev()}
      >
        <ChevronLeft size={20} className="text-gray-700" />
      </button>

      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-primary-yellow rounded-full shadow-lg p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi && emblaApi.scrollNext()}
      >
        <ChevronRight size={20} className="text-gray-700" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
        <div className="flex justify-center space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => emblaApi && emblaApi.scrollTo(idx)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300 shadow-sm",
                idx === selectedIndex
                  ? "bg-primary-yellow w-7 outline outline-gray-200"
                  : "bg-gray-400/70 backdrop-blur-sm outline outline-white"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
