"use client";

import { Card, CardContent } from "@/components/ui/card";

export default function ItemCardSkeleton() {
  return (
    <Card className="group relative w-80 max-md:w-sm m-0 p-0 overflow-hidden rounded-md transition-all duration-300 border border-gray-200 shadow hover:shadow-xl">
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10">
        <div className="h-5 w-16 bg-gray-300 rounded-full" />
      </div>

      {/* Carousel Skeleton */}
      <div className="h-70 bg-gray-200 w-full" />

      <CardContent className="p-5 pt-0 flex flex-col h-full">
        {/* Title and Price */}
        <div className="space-y-2 mt-4">
          <div className="h-5 w-3/4 bg-gray-300 rounded" />
          <div className="h-4 w-1/4 bg-gray-300 rounded" />
        </div>

        {/* Location & Time */}
        <div className="flex gap-4 mt-3">
          <div className="h-3 w-20 bg-gray-300 rounded" />
          <div className="h-3 w-24 bg-gray-300 rounded" />
        </div>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Actions */}
        <div className="flex justify-between items-center mt-5">
          <div className="flex gap-2">
            <div className="h-9 w-9 bg-gray-300 rounded-full" />
            <div className="h-9 w-9 bg-gray-300 rounded-full" />
          </div>
          <div className="h-9 w-28 bg-gray-300 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
}
