/* eslint-disable @next/next/no-img-element */
"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { useHasMounted } from "@/hooks/useHasMounted"; // Adjust path based on your folder structure
import { Card, CardContent } from "@/components/ui/card";

const images = [
    "/images/property/img2.png",
    "/images/property/img1.png",
    "/images/property/img3.png",
    "/images/property/img1.png",
    "/images/property/img2.png",
    "/images/property/img3.png",
];

export const GalleryTab = () => {
  const hasMounted = useHasMounted();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  if (!hasMounted) return null; // avoid hydration error

  return (
      <CardContent className="w-full p-2">
        <div className="relative">
          <div className="overflow-hidden rounded-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Gallery image ${index + 1}`}
                  className="flex-none w-full h-[300px] object-cover"
                />
              ))}
            </div>
          </div>

          {/* Left Arrow */}
          <button
            onClick={scrollPrev}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/70 hover:bg-white text-black rounded-full p-1 shadow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={scrollNext}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/70 hover:bg-white text-black rounded-full p-1 shadow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <div
                key={index}
                className={clsx(
                  "w-2.5 h-2.5 rounded-full bg-primary-yellow",
                  selectedIndex === index && "bg-white"
                )}
              />
            ))}
          </div>
        </div>
      </CardContent>
  );
};
