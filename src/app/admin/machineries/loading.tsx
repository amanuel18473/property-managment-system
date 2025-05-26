import { Skeleton } from "@/components/ui/skeleton";

export default function MachineryListLoading() {
  return (
    <div className="border rounded-lg">
      <div className="overflow-auto">
        <div className="border-b">
          <div className="grid grid-cols-8 gap-4 p-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
        <div className="divide-y">
          {Array.from({ length: 4 }).map((_, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-8 gap-4 p-4">
              {Array.from({ length: 8 }).map((_, colIndex) => (
                <div key={colIndex} className="flex items-center gap-2">
                  {colIndex === 0 && (
                    <Skeleton className="h-14 w-14 rounded-md" />
                  )}
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
