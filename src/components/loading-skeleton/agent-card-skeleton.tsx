import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

const AgentContactCardSkeleton = () => {
  return (
    <Card className="p-6 w-full">
      <Skeleton className="h-6 w-48 mb-4" />
      <div className="flex items-center gap-4 mb-4">
        <Skeleton className="w-16 h-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="w-4 h-4" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Skeleton className="h-5 w-40 mb-2" />
        <Skeleton className="h-24 w-full mb-3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </Card>
  );
};
