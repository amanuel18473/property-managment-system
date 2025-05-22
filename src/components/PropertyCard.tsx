"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import ImageWithFallback from "./shared/image-with-fallback";
import Link from "next/link";
import { Property } from "../types/property.type";

interface PropertyCardProps {
  item: Property;
  variant?: "grid" | "list";
}

export default function PropertyCard({
  item,
  variant = "grid",
}: PropertyCardProps) {
  // Sanitize images: only allow valid URLs or paths, fallback to placeholder
  const images = Array.isArray(item.images) && item.images.length > 0
    ? item.images.map(img => img || "/placeholder.jpg").filter(
        (img) =>
          typeof img === "string" &&
          img.trim() !== "" &&
          (img.startsWith("/") || img.startsWith("http"))
      )
    : ["/placeholder.jpg"];
  if (images.length === 0) images.push("/placeholder.jpg");

  const categoryName = item.category?.name || "Unknown";

  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    // Check bookmark status when component mounts
    const bookmarks = JSON.parse(
      localStorage?.getItem("bookmarkedProperties") || "[]"
    );
    setIsBookmarked(bookmarks.includes(item.id));
  }, [item.id]);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    const bookmarks = JSON.parse(
      localStorage?.getItem("bookmarkedProperties") || "[]"
    );

    if (isBookmarked) {
      // Remove from bookmarks
      const updatedBookmarks = bookmarks.filter(
        (id: string | number) => id !== item.id
      );
      localStorage.setItem(
        "bookmarkedProperties",
        JSON.stringify(updatedBookmarks)
      );
    } else {
      // Add to bookmarks
      bookmarks.push(item.id);
      localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarks));
    }
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Card
      className={`${variant === "list" ? "flex-none w-[300px]" : ""
        } rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg p-0 cursor-pointer`}
    >
      <div className="relative h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={images[0]}
            alt={item.name}
            fill
            className="object-cover"
            fallbackSrc="/placeholder.jpg"
          />
        </div>
        <span
          className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${item.status === "sell" ? "bg-[#00157F]" : "bg-orange-500"
            }`}
        >
          {item.status.toUpperCase()}
        </span>

        <button
          className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          onClick={handleBookmark}
        >
          <svg
            className={`w-4 h-4 ${isBookmarked
                ? "text-orange-500 fill-current"
                : "text-gray-400 fill-current hover:text-orange-500"
              } transition-colors`}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>
      </div>

      <CardContent className="px-5 pb-5 pt-0 -mt-4">
        <div className="flex items-start justify-between">
          <h2 className="text-base font-semibold text-card-title line-clamp-1">
            {item.name}
          </h2>
        </div>

        <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
          ETB {item.price}
        </div>
         <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
           {categoryName}
        </div>

        {/* <div className="flex items-center gap-2 text-xs text-gray-600">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-1">
            {variant === 'list' ? `${item.address}, ${item.city}` : item.location}
          </span>
        </div> */}

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 text-xs text-gray-700">
            <span className="flex items-center gap-1">
              📐 {item.area}
              {typeof item.area === "number" ? " sq.m" : ""}
            </span> 
              <>
                <span className="flex items-center gap-1">🛏 {item.rooms?.bathRooms}</span>
                <span className="flex items-center gap-1">🛁 {item.rooms?.bedRooms}</span>
              </>
            
          </div>

          <div className="pt-1">
            <Link
              className="text-xs px-3 py-1 text-primary-yellow border border-primary-yellow rounded-full shadow hover:bg-primary-yellow hover:text-white transition-all"
              href={`/property/${item._id}`}
            >
              Details
            </Link>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
