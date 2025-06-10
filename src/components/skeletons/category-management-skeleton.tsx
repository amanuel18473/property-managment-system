import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CategoryManagementSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 border rounded-lg"
          >
            <div className="pr-10">
              <Skeleton className="h-5 w-32 mb-2" />
              <Skeleton className="h-4 w-24" />
            </div>

            <Card className="flex-1 flex items-center justify-center p-4 rounded-lg">
              <div className="flex-1 flex flex-col items-center">
                <div className="flex flex-wrap gap-2 justify-center">
                  {Array.from({ length: 3 }).map((_, subIndex) => (
                    <Skeleton
                      key={subIndex}
                      className="h-8 w-24 rounded-full"
                    />
                  ))}
                </div>
              </div>
            </Card>

            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-9 rounded-md" />
              <Skeleton className="h-9 w-9 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 