import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-15 overflow-x-auto pb-4 scrollbar-hide">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="rounded-xl shadow-md overflow-hidden bg-white">
          {/* Image Skeleton */}
          <div className="relative h-[200px]">
            <Skeleton className="h-full w-full" />
          </div>

          <CardContent className="px-4 pb-4 pt-0 -mt-2">
            {/* Title */}
            <div className="flex items-start justify-between">
              <Skeleton className="h-5 w-3/4" />
            </div>

            {/* Price */}
            <Skeleton className="h-4 w-1/3 mt-2" />

            {/* Category */}
            <Skeleton className="h-4 w-1/4 mt-2" />

            {/* Details */}
            <div className="flex justify-between items-center mt-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-3 w-12" />
              </div>
              <Skeleton className="h-7 w-16 rounded-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
} 