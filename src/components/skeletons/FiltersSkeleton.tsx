import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function FiltersSkeleton() {
  return (
    <Card className="shadow-md rounded-xl">
      <CardContent className="pt-0 space-y-5">
        {/* Buy/Rent Toggle */}
        <CardContent>
          <div className="flex bg-gray-100 p-1 rounded-md">
            <Skeleton className="h-8 w-1/2 rounded-md bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
            <Skeleton className="h-8 w-1/2 rounded-md bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          </div>
        </CardContent>

        {/* Location */}
        <div>
          <Skeleton className="h-4 w-16 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          <Skeleton className="h-4 w-12 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
          <Skeleton className="h-10 w-full rounded-md border border-orange-300 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
        </div>

        {/* Price Range */}
        <div>
          <Skeleton className="h-4 w-24 mb-2 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Price Range label */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Skeleton className="h-4 w-16 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Min Price label */}
              <Skeleton className="h-10 w-full rounded-md border border-orange-300 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Min Price input */}
            </div>
            <div>
              <Skeleton className="h-4 w-16 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Max Price label */}
              <Skeleton className="h-10 w-full rounded-md border border-orange-300 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Max Price input */}
            </div>
          </div>
        </div>

        {/* Rooms */}
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index}>
              <Skeleton className="h-4 w-20 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-8 w-8 rounded-full border border-orange-300 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
                <Skeleton className="h-4 w-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
                <Skeleton className="h-8 w-8 rounded-full border border-orange-300 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
              </div>
            </div>
          ))}
        </div>

        {/* Furnished Type */}
        <div>
          <Skeleton className="h-4 w-24 mb-2 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Furnished Type label */}
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Skeleton className="h-4 w-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Checkbox */}
                <Skeleton className="h-4 w-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Label */}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 