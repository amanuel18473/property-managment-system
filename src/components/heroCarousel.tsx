"use client";

import { landingContentData } from "@/type/landing.interface";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import HeroNavbar from "./heroNavbar";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GridPage from "../app/grid/listPage";

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
   const [showGridPage, setShowGridPage] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect(); // initial

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);
  if (showGridPage) {
    return <GridPage />;
  }
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {landingContentData.map((content, index) => (
            <div
              key={index}
              className="min-w-full h-full relative flex-shrink-0"
            >
              <Image
                src={content.image.url}
                alt={content.image.alt || "Property Image"}
                fill
                className="object-contain"
                priority
              />

              {/* Text with overlay background on image */}
              <div className="absolute inset-0 bg-black/40 flex flex-col items-start justify-center px-6 text-center">
                <div className="absolute top-0 w-full px-5 py-3">
                  <HeroNavbar />
                </div>
                <div className="w-1/3 absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2">
                  <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    {content.title}
                  </h1>
                  <p className="text-white text-lg md:text-xl">
                    {content.description}
                  </p>
                </div>
                <div className="absolute bottom-1/5  right-5  -translate-x-1/2 flex gap-4 font-sans">
                <button
                    onClick={() => setShowGridPage(true)}
                    className="text-2xl px-5 py-3 bg-primary-yellow hover:bg-primary-yellow/80 text-black rounded-md flex items-center gap-2"
                  >
                    <Image
                      src="/icons/property-icon.svg"
                      alt="Property"
                      width={20}
                      height={20}
                    />
                    Property
                  </button>

                  <Link
                    href="/machinery"
                    className="text-2xl px-5 py-3 bg-secondary-blue hover:bg-secondary-blue/80 text-white rounded-md flex items-center gap-2"
                  >
                    <Image
                      src="/icons/machinery-icon.svg"
                      alt="Machinery"
                      width={20}
                      height={20}
                    />{" "}
                    Machinery
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-white/70 p-3 rounded-full hover:bg-white transition"
      >
        <ChevronLeft className="h-6 w-6 text-gray-800" />
      </button>
      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-white/70 p-3 rounded-full hover:bg-white transition"
      >
        <ChevronRight className="h-6 w-6 text-gray-800" />
      </button>
    </section>
  );
}
