import { Skeleton } from "../ui/skeleton";
import { MachineryDetailTabsSkeleton } from "./machinery-details-tab-skeleton";
import { AgentContactCardSkeleton } from "./agent-contact-card-skeleton";

export const MachineryDetailSkeleton = () => {
  return (
    <div className="mx-0 py-6 space-y-2">
      <div className="relative">
        {/* Image Carousel Skeleton */}
        <div className="w-full h-[300px] bg-gray-200 rounded-md animate-pulse"></div>

        {/* Overview Skeleton */}
        <div className="relative -top-5 left-0 right-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md w-full max-w-5xl mx-auto animate-pulse">
            <div className="flex flex-col gap-2 w-full md:w-2/3">
              <Skeleton className="h-6 w-48 mb-2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-40 mt-2" />
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-3 w-full md:w-1/3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-32" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-20" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-10 mx-auto flex gap-6">
        <div className="w-2/3">
          <MachineryDetailTabsSkeleton />
        </div>
        <div className="w-1/3">
          <AgentContactCardSkeleton />
        </div>
      </div>

      {/* Related Items Section Skeleton */}
      <div className="px-4 md:px-6 pt-4">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse"
            >
              <Skeleton className="h-40 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
