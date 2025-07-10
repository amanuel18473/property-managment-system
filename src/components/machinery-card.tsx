"use client";
import { Card, CardContent } from "@/components/ui/card";

import { MachineryItem } from "@/types/machinery.interface";
import ImageCarousel from "./ImageCarousel";

interface Props {
  data: MachineryItem;
}

export default function MachineryCard({ data }: Props) {
  return (
    <Card
      key={data.id}
      className="rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg"
    >
      {/* Image Carousel with Featured Badge */}
      <div className="relative h-56">
        <ImageCarousel images={data.images} />

        {data.isFeatured && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-md shadow-md">
            Featured
          </span>
        )}

        <span
          className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${
            data.rentPrice ? "bg-orange-500" : "bg-blue-600"
          }`}
        >
          {data.rentPrice ? "For Rent" : "For Sale"}
        </span>
      </div>

      {/* Card Content */}
      <CardContent className="px-4 py-3 space-y-2">
        <div className="flex justify-between items-start">
          <h2 className="text-lg font-semibold text-[#F59E0B] leading-tight">
            {data.title}
          </h2>
          <button
            className="focus:outline-none"
            onClick={() => localStorage.setItem("favorite", data.id)}
          >
            <svg
              className="w-5 h-5 text-gray-400 hover:text-orange-500 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </button>
        </div>

        <div className="text-sm text-gray-600">
          {data.brand} • {data.model} • {data.year}
        </div>

        <div className="text-blue-800 font-bold text-base">
          ${Number(data.price).toLocaleString()}
          {data.negotiable && (
            <span className="ml-1 text-xs text-gray-500 font-medium">
              (Negotiable)
            </span>
          )}
        </div>

        {data.rentPrice && (
          <div className="text-sm text-gray-500">
            Rent: ${Number(data.rentPrice).toLocaleString()} / day
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-gray-700">
          📍 {data.location}
        </div>

        <div className="text-sm text-gray-600">{data.category}</div>

        <div className="pt-2 pb-4 flex justify-end">
          <button className="text-sm px-4 py-1.5 text-primary border border-primary rounded-full hover:bg-primary hover:text-white transition-all">
            View Details
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
