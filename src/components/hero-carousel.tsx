"use client";

import { landingContentData } from "@/types/landing.interface";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Sarabun } from "next/font/google";
import ImageWithFallback from "./shared/image-with-fallback";
import { cn } from "@/lib/utils";

export const sarabun = Sarabun({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Load only the weights you need
  display: "swap",
});

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi) return;

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    const onSelect = () => {
      emblaApi.selectedScrollSnap();
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative h-screen w-full">
      {/* Scrollable image carousel in background */}
      <div className="absolute inset-0 z-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full w-full">
          {landingContentData.map((content, index) => (
            <div
              key={index}
              className="min-w-full h-screen relative flex-shrink-0"
            >
              <Image
                src={content.image.url}
                alt={content.image.alt || "Background Image"}
                fill
                className="object-cover"
                priority
              />
            </div>
          ))}
        </div>
      </div>

      {/* Overlay content */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full w-full bg-black/10  text-center">
        {/* Title */}
        <div className="flex items-center justify-center w-full h-full gap-8 pt-10">
          <Link href="/property" className="cursor-pointer">
            <Button className="cursor-pointer text-lg px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 h-auto">
              <Image
                src="/icons/property-icon.svg"
                alt="Property"
                width={22}
                height={22}
                className="filter brightness-0 invert"
              />
              <span className="font-semibold tracking-wide text-primary-yellow">
                Property
              </span>
            </Button>
          </Link>

          <Link href="/machinery" className="cursor-pointer">
            <Button
              variant="outline"
              className="cursor-pointer group text-lg px-8 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 h-auto"
            >
              <Image
                src="/icons/machinery-icon.svg"
                alt="Machinery"
                width={22}
                height={22}
                className="invert sepia saturate-[600%] hue-rotate-[10deg] brightness-[95%]"
              />
              <span className="font-semibold tracking-wide">Machinery</span>
            </Button>
          </Link>
          {/* <h1
            className={cn(
              sarabun.className,
              "text-center text-white text-2xl md:text-3xl lg:text-4xl font-bold px-4"
            )}
          >
            {activeContent.title}
            
          </h1> */}
        </div>

        {/* Buttons */}
        <div className="absolute bottom-1/4 left-0 right-0 flex max-md:justify-center max-md:items-center md:left-2/4  gap-4 max-md:px-4  font-sans">
          {/* <div className="absolute bottom-1/4 md:right-2 -translate-x-1/2 flex gap-6 font-sans"> */}
          {/* <Link href="/property" className="cursor-pointer">
            <Button className="cursor-pointer text-lg px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 h-auto">
              <Image
                src="/icons/property-icon.svg"
                alt="Property"
                width={22}
                height={22}
                className="filter brightness-0 invert"
              />
              <span className="font-semibold tracking-wide text-primary-yellow">
                Property
              </span>
            </Button>
          </Link>

          <Link href="/machinery" className="cursor-pointer">
            <Button
              variant="outline"
              className="cursor-pointer group text-lg px-8 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 h-auto"
            >
              <Image
                src="/icons/machinery-icon.svg"
                alt="Machinery"
                width={22}
                height={22}
                className="invert sepia saturate-[600%] hue-rotate-[10deg] brightness-[95%]"
              />
              <span className="font-semibold tracking-wide">Machinery</span>
            </Button>
          </Link> */}
        </div>
      </div>
    </section>
  );
}
