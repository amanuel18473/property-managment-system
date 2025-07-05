"use client";

import React, { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import ImageWithFallback from "@/components/shared/image-with-fallback";

const partners = [
  { name: "Ethio Telecom", logo: "/images/partners/ethio-telecom.png" },
  { name: "Zemen Insurance", logo: "/images/partners/zemen.png" },
  { name: "Zemen Bank", logo: "/images/partners/zemen_bank.png" },
  { name: "Dash Bank", logo: "/images/partners/dashn bank.png" },
  { name: "Trust Technology", logo: "/images/partners/trust-tech.png" },
  { name: "Awash Bank", logo: "/images/partners/awashbank.png" },
  { name: "Tsehay Bank", logo: "/images/partners/tsehay.png" },
];

export default function OurPartners() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", dragFree: true },
    [Autoplay({ delay: 4000, stopOnInteraction: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onInit();
    onSelect();
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <section id="partners" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-primary-yellow font-bold text-center mb-10 tracking-tight">
          Our Partners
        </h2>

        <div className="relative mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex items-center gap-8 md:gap-12">
              {partners.map((partner, index) => (
                <Partner key={index} partner={partner} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-10 gap-2">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              className={`size-3 rounded-full transition-all duration-300 ${
                idx === selectedIndex ? "bg-primary-yellow w-6" : "bg-gray-300"
              }`}
              onClick={() => onDotButtonClick(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Partner({
  partner,
}: {
  partner: {
    name: string;
    logo: string;
  };
}) {
  return (
    <div className="relative h-24 w-48 flex-shrink-0">
      <ImageWithFallback
        src={partner.logo}
        alt={`${partner.name} logo`}
        fill
        className="object-contain opacity-90 hover:opacity-100"
      />
    </div>
  );
}
