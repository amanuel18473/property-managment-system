"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function RelatedListSkeleton() {
  return (
    <div className="w-full px-20">
      <Skeleton className="h-8 w-48 mb-6" /> {/* Title skeleton */}
      <div className="flex overflow-x-auto gap-8 pb-4 scrollbar-hide">
        {[1, 2, 3, 4, 5].map((index) => (
          <Card key={index} className="flex-none w-[300px] rounded-xl shadow-md overflow-hidden bg-white p-0">
            {/* Image skeleton */}
            <div className="relative h-[300px] bg-gray-200">
              <Skeleton className="absolute inset-0" />
            </div>

            <CardContent className="px-5 pb-5 pt-4 space-y-3">
              {/* Title skeleton */}
              <Skeleton className="h-5 w-3/4" />
              
              {/* Price skeleton */}
              <Skeleton className="h-4 w-1/2" />
              
              {/* Category skeleton */}
              <Skeleton className="h-4 w-1/3" />

              {/* Details skeleton */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}