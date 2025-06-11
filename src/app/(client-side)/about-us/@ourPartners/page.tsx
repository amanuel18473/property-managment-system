"use client";

import React, { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import ImageWithFallback from "@/components/shared/image-with-fallback";

const partners = [
  { name: "Ethio Telecom", logo: "/images/partners/ethio-telecom.png" },
  { name: "Safaricom Ethiopia", logo: "/images/partners/safaricom.png" },
  { name: "Gift Real Estate", logo: "/images/partners/gift-real-estate.png" },
  {
    name: "Sur Construction PLC",
    logo: "/images/partners/sur-construction.png",
  },
  { name: "Trust Technology", logo: "/images/partners/trust-tech.png" },
  { name: "Ayat Real Estate", logo: "/images/partners/ayat-share.png" },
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

  const onInit = useCallback((emblaApi) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <section
      id="partners"
      className="container mx-auto px-4 py-10 bg-gradient-to-b from-gray-50 to-white"
    >
      <h2 className="text-4xl text-primary-yellow font-bold  mb-5 tracking-tight">
        Our Partners
      </h2>

      <div className="relative w-fit mx-auto">
        <div className="overflow-hidden " ref={emblaRef}>
          <div className="flex gap-8 md:gap-12">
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
    <ImageWithFallback
      src={partner.logo}
      // quality={100}
      fallbackSrc="/placeholder-logo.svg"
      alt={`${partner.name} logo`}
      width={300}
      height={300}
      className="object-contain opacity-90 hover:opacity-100"
    />
  );
}
