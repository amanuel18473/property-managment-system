"use client";
import ItemCard from "@/components/shared/item-card";
import { Button } from "@/components/ui/button";
import { useMachineryList } from "@/hooks/machineries/useMachineries";
import { demoMachineryData } from "@/types/machinery.interface";

export default function MachineryListingPage() {
  // const { data: machinery, isLoading } = useMachineryList();

  // if (isLoading)
  //   return (
  //     <div>
  //       {Array.from({ length: 6 }).map((num) => (
  //         <ItemCardSkeleton key={num} />
  //       ))}
  //     </div>
  //   );

  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {demoMachineryData.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      <div className="flex justify-end items-center gap-2 mt-6">
        {[1, 2, 3, 4].map((num) => (
          <Button key={num} variant="outline" className="px-3 py-1 h-auto">
            {num}
          </Button>
        ))}
        <Button variant="outline" className="px-3 py-1 h-auto">
          Next
        </Button>
      </div>
    </div>
  );
}
