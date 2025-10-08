"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { CardContent } from "@/components/ui/card";

export const GalleryTab = ({
  imageUrls = [],
}: {
  imageUrls?: {
    url: string;
    publicId: string;
  }[];
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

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

  return (
    <CardContent className="w-full -mx-0 sm:mx-0">
      <div className="relative">
        <div className="overflow-hidden rounded-none sm:rounded-xl" ref={emblaRef}>
          <div className="flex">
            {imageUrls.map((img, index) => (
              <div key={index} className="relative flex-[0_0_100%] min-w-0 justify-center items-center">
                <div className="flex items-center justify-center rounded-lg">
                <div className="relative rounded-lg h-[250px] sm:h-[350px] md:h-[400px] w-full">
                  <ImageWithFallback
                    src={img.url}
                    alt={`Gallery image ${index + 1}`}
                    fill
                    className="object-contain sm:object-cover"
                    priority={index === 0}
                    sizes="100vw"
                  />
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between p-2 sm:p-4">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className={clsx(
              "p-1.5 sm:p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
              !canScrollPrev && "opacity-50 cursor-not-allowed"
            )}
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className={clsx(
              "p-1.5 sm:p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
              !canScrollNext && "opacity-50 cursor-not-allowed"
            )}
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
          {imageUrls.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={clsx(
                "w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all",
                selectedIndex === index
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/70"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </CardContent>
  );
};
