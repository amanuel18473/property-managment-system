"use client";

import { CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SubCategoriesFilterCardSkeleton() {
  return (
    <CardContent>
      <div className="mb-4">
        <Skeleton className="h-5 w-40" />
      </div>
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-24 rounded-full" />
        ))}
      </div>
    </CardContent>
  );
}
