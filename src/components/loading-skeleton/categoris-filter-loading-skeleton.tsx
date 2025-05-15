"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoriesFilterCardSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="text-center">
          <Skeleton className="h-6 w-32 mx-auto" />
        </div>
        <ul className="space-y-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-6 w-full rounded-md" />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
