/* eslint-disable @next/next/no-img-element */
"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { useHasMounted } from "@/hooks/useHasMounted";
import { Card, CardContent } from "@/components/ui/card";
import ImageWithFallback from "@/components/shared/image-with-fallback";

export const GalleryTab = ({ imageUrls = [] }: { imageUrls?: string[] }) => {
  const hasMounted = useHasMounted();
  const validImages = (imageUrls && imageUrls.length > 0 ? imageUrls : ["/placeholder.jpg"]).map(img => img || "/placeholder.jpg");
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'center',
    slidesToScroll: 1,
    containScroll: 'trimSnaps'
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

  if (!hasMounted) return null; // avoid hydration error

  return (
    <CardContent className="w-full">
      <div className="relative">
        <div className="overflow-hidden rounded-xl" ref={emblaRef}>
          <div className="flex">
            {validImages.map((img, index) => (
              <div key={index} className="relative flex-[0_0_100%] min-w-0">
                <div className="relative h-[400px] w-full">
                  <ImageWithFallback
                    src={img}
                    alt={`Gallery image ${index + 1}`}
                    fill
                    className="object-cover"
                    fallbackSrc="/placeholder.jpg"
                    priority={index === 0}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between p-4">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className={clsx(
              "p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
              !canScrollPrev && "opacity-50 cursor-not-allowed"
            )}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className={clsx(
              "p-2 rounded-full bg-white/70 hover:bg-white text-black shadow transition-all",
              !canScrollNext && "opacity-50 cursor-not-allowed"
            )}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {validImages.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={clsx(
                "w-2.5 h-2.5 rounded-full transition-all",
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
