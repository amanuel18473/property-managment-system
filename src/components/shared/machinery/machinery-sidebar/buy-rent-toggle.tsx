import { useUpdateSearchParams } from "@/hooks/use-params";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { useSearchParams } from "next/navigation";
import { CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

export function BuyRentToggleContent() {
  const { updateUrlParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get(SearchFiltersParam.TYPE) || "buy";
  return (
    <CardContent className="flex gap-4">
      <div className="flex gap-4 bg-gray-200 px-2 py-1 w-full">
        {["buy", "rent"].map((type) => (
          <Button
            key={type}
            onClick={() => updateUrlParam("type", type)}
            className={cn(
              "flex-1  text-center",
              typeParam === type
                ? "bg-primary-yellow hover:bg-primary-yellow/80 text-black"
                : "bg-white hover:bg-gray-100 text-gray-700"
            )}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        ))}
      </div>
    </CardContent>
  );
}

export default function BuyRentToggle() {
  return (
    <Suspense fallback={null}>
      <BuyRentToggleContent />
    </Suspense>
  );
}
