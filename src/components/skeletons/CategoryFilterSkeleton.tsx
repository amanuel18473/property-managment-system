import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoryFilterSkeleton() {
  return (
    <Card className="shadow-md rounded-xl">
      <CardContent className="pt-0">
        <Skeleton className="h-7 w-24 mb-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" /> {/* Category title */}
        <div className="max-h-60 overflow-y-auto pr-1">
          <ul className="space-y-0">
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className="px-3 py-2 border-b">
                <Skeleton 
                  className="h-6 w-full rounded-md bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" 
                />
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
} 