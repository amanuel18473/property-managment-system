import MachineryCard from "@/components/machinery-card";
import { Button } from "@/components/ui/button";
import { demoMachineryData } from "@/type/machinery.interface";

export default function MachineryListingPage() {
  return (
    <div className="flex-1 space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {demoMachineryData.map((item) => (
          <MachineryCard key={item.id} data={item} />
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
