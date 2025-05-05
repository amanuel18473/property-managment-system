"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import ImageCarousel from "./ImageCarousel";
import Link from "next/link";

interface PropertyCardProps {
  item: {
    id: string | number;
    title: string;
    price: string;
    status: string;
    imageUrl?: string[];
    images?: string[];
    location?: string;
    address?: string;
    city?: string;
    area: string | number;
    beds?: number;
    showers?: number;
    rating?: number;
    views?: number;
  };
  variant?: "grid" | "list";
}

export default function PropertyCard({
  item,
  variant = "grid",
}: PropertyCardProps) {
  const router = useRouter();
  const images = item.imageUrl || item.images || [];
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
      className={`${
        variant === "list" ? "flex-none w-[300px]" : ""
      } rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg p-0 cursor-pointer`}
    >
      <div className="relative h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageCarousel images={images} />
        </div>
        <span
          className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${
            item.status === "Buy" ? "bg-blue-600" : "bg-orange-500"
          }`}
        >
          {item.status}
        </span>

        <button
          className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
          onClick={handleBookmark}
        >
          <svg
            className={`w-4 h-4 ${
              isBookmarked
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
          <h2 className="text-base font-semibold text-[#F59E0B] line-clamp-1">
            {item.title}
          </h2>
        </div>

        <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
          <svg
            className="w-3 h-3 text-blue-800"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 18l-6-5V5a2 2 0 012-2h8a2 2 0 012 2v8l-6 5z" />
          </svg>
          {item.price}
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

        <div className="flex items-center gap-3 text-xs text-gray-700">
          <span className="flex items-center gap-1">
            📐 {item.area}
            {typeof item.area === "number" ? " sq.m" : ""}
          </span>
          {variant === "list" ? (
            <>
              <span className="flex items-center gap-1">⭐ {item.rating}</span>
              <span className="flex items-center gap-1">👁️ {item.views}</span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-1">🛏 {item.beds}</span>
              <span className="flex items-center gap-1">🛁 {item.showers}</span>
            </>
          )}
        </div>

        <div className="pt-1 flex justify-end">
          <Link
            className="text-xs px-3 py-1 text-primary-yellow border border-primary-yellow rounded-full shadow hover:bg-primary-yellow hover:text-white transition-all"
            href={`/property/${item.id}`}
            // as={`/property/${item.title}`}
          >
            View Details
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
