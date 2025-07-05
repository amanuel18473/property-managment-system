import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export const AgentContactCardSkeleton = () => {
  return (
    <Card className="p-6 space-y-6">
      {/* Agent Info Section */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-32" />

        {/* Agent Avatar and Name */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>

        {/* Agent Stats */}
        <div className="flex justify-between items-center py-3 border-t border-b">
          <div className="text-center">
            <Skeleton className="h-5 w-8 mx-auto mb-1" />
            <Skeleton className="h-3 w-12" />
          </div>
          <div className="text-center">
            <Skeleton className="h-5 w-8 mx-auto mb-1" />
            <Skeleton className="h-3 w-12" />
          </div>
          <div className="text-center">
            <Skeleton className="h-5 w-8 mx-auto mb-1" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="space-y-3">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      {/* Contact Info */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-20" />
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
      </div>

      {/* Response Time */}
      <div className="pt-3 border-t">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </Card>
  );
};
