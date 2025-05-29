import { Skeleton } from "@/components/ui/skeleton";

export const PropertyDetailSkeleton = () => {
  return (
    <div className="container mx-auto py-0 space-y-0 bg-gray-50">
      {/* Navbar Skeleton */}
      <div className="sticky top-0 bg-white z-50 shadow-md">
        <div className="w-full flex items-center justify-between flex-wrap gap-4 py-1 px-10">
          <div className="flex items-center gap-1">
            <Skeleton className="w-20 h-20 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
        </div>
      </div>

      {/* Image Overview Skeleton */}
      <div className="pt-1 pb-1 px-10 h-[500px]">
        <Skeleton className="w-full h-full rounded-xl" />
      </div>

      {/* Overview Card Skeleton */}
      <div className="px-10 mx-auto">
        <div className="px-8 py-2 rounded-[20px] shadow flex justify-between items-between w-full bg-white">
          <div className="flex flex-col gap-4 w-2/3">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-10 w-40" />
          </div>
          <div className="flex flex-col items-end gap-4 w-1/3">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-8 w-32" />
            <div className="flex gap-2">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Contact Agent Skeleton */}
      <div className="px-10 mx-auto flex gap-6 mt-4">
        <div className="w-3/4">
          <div className="mt-4 p-5 md:p-8 bg-white shadow-lg rounded-xl">
            {/* Tabs List Skeleton */}
            <div className="flex gap-4 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-10 w-24" />
              ))}
            </div>
            {/* Tab Content Skeleton */}
            <Skeleton className="w-full h-[400px] rounded-xl" />
          </div>
        </div>
        <div className="w-1/4">
          <div className="max-w-md mt-8">
            <div className="space-y-3 p-4 bg-white rounded-xl shadow">
              <Skeleton className="h-6 w-48" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-[150px] w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Related Items Skeleton */}
      <div className="w-full px-20 pt-4">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="flex gap-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-none w-[300px]">
              <Skeleton className="h-[300px] w-full rounded-xl" />
              <div className="space-y-2 mt-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <div className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}; 