"use client";

import React, { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  BookmarkIcon,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { Card, CardContent } from "../ui/card";
import ImageWithFallback from "./image-with-fallback";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { slugify } from "@/lib/slugify";
import {
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Tooltip,
} from "@radix-ui/react-tooltip";
import { MachineryItem } from "@/types/machinery.type";

import { formatDistanceToNow } from "date-fns";

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

export default function ItemCard({ item }: { item: MachineryItem }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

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
    <Card className="group relative w-72 max-md:w-sm m-0 p-0 overflow-hidden rounded-md transition-all duration-300 border border-gray-200 shadow hover:shadow-xl">
      <div className="absolute top-4 left-4 z-10">
        <Badge
          variant="secondary"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 text-xs font-semibold rounded-full transition-all duration-300 shadow-md"
        >
          {item.availabilityType}
        </Badge>
      </div>

      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {item.imageUrls.map((img, idx) => (
              <div key={idx} className=" w-full flex-none  h-60 object-cover">
                <ImageWithFallback
                  src={img}
                  alt={item.name}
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
            {item.imageUrls.map((_, idx) => (
              <button
                key={idx}
                onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300 shadow-sm",
                  idx === selectedIndex
                    ? "bg-primary-yellow w-7 outline outline-gray-200"
                    : "bg-gray-400/70 backdrop-blur-sm  outline outline-white"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <CardContent className="p-5 pt-0 flex flex-col h-full">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-primary-yellow mb-1">
            {item.name}
          </h2>
          <div className="flex items-center justify-between mb-2">
            <p className="text-lg font-semibold text-blue-600 mr-2">
              {item.price}
            </p>
            <p className="text-lg font-semibold text-blue-600 mr-2">
              {item.subcategory.name}
            </p>
          </div>

          <div className="flex items-center text-gray-500 gap-4 mt-2">
            <div className="flex items-center text-xs">
              <MapPin size={12} className="mr-1" />
              <span>{item.address.city}</span>
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Clock size={12} className="mr-1" />
              <span>
                {formatDistanceToNow(new Date(item.updatedAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-grow" />

        <div className="flex justify-between items-center mt-4">
          <div className="flex space-x-3">
            <TooltipProvider>
              <Tooltip delayDuration={200}>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                      "rounded-full transition-all duration-300",
                      isBookmarked
                        ? "bg-blue-50 border-blue-200 hover:bg-blue-100"
                        : "border-gray-300 hover:bg-gray-100"
                    )}
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    aria-labelledby="bookmark-button"
                    aria-label={
                      isBookmarked
                        ? "Remove from bookmarks"
                        : "Add to bookmarks"
                    }
                  >
                    <BookmarkIcon
                      className={cn(
                        "h-4 w-4 transition-colors",
                        isBookmarked
                          ? "text-blue-600 fill-blue-600"
                          : "text-gray-600"
                      )}
                    />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
                  sideOffset={5}
                >
                  <p>
                    {isBookmarked
                      ? "Remove from bookmarks"
                      : "Add to bookmarks"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip delayDuration={200}>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-labelledby="add-to-cart-button"
                    aria-label="Add to cart"
                    className="rounded-full border-gray-300 transition-all duration-300 hover:bg-orange-50 hover:border-orange-200"
                  >
                    <ShoppingCart className="h-4 w-4 text-gray-600 group-hover:text-orange-600 transition-colors" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
                  sideOffset={5}
                >
                  <p>Add to cart</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <div className="relative group">
            <Link
              href={`/machinery/${item.id}`}
              as={`/machinery/${slugify(item.name)}-${item.id}`}
              className="text-sm lg:text-base bg-primary-yellow/80 hover:bg-primary-yellow text-black font-medium rounded-full px-5 py-2 shadow-md transition-all duration-300 flex items-center"
            >
              View Detail
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 opacity-70" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
