import { useUpdateSearchParams } from "@/hooks/use-params";
import { SearchFiltersParam } from "@/type/search-filters-param.enum";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { cn } from "@/lib/utils";

export default function BuyRentToggle() {
  const { updateParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get(SearchFiltersParam.TYPE) || "buy";
  return (
    <Card>
      <CardContent className="flex gap-4 p-4">
        {["buy", "rent"].map((type) => (
          <Button
            key={type}
            onClick={() => updateParam("type", type)}
            className={cn(
              "flex-1 py-3 text-center",
              typeParam === type
                ? "bg-primary-yellow hover:bg-primary-yellow/80 text-black"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            )}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
