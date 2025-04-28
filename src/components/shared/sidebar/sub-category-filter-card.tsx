"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { useSearchParams } from "next/navigation";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { SearchFiltersParam } from "@/type/search-filters-param.enum";

export const subCategories = [
  { id: "all", label: "All" },
  { id: "tractor", label: "Tractor" },
  { id: "excavator", label: "Excavator" },
  { id: "loader", label: "Loader" },
  { id: "drill", label: "Drill" },
  { id: "baler", label: "Baler" },
];

export default function SubCategoriesFilterCard() {
  const { updateSubCategoryParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const subcategory =
    searchParams.getAll(SearchFiltersParam.SUBCATEGORY) || "all";
  return (
    <Card>
      <CardContent>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          Sub Categories
        </h3>
        <div className="flex flex-wrap gap-3">
          {subCategories.map(({ id, label }) => (
            <Button
              key={id}
              variant={subcategory.includes(id) ? "default" : "outline"}
              onClick={() =>
                updateSubCategoryParam(SearchFiltersParam.SUBCATEGORY, id)
              }
              className={cn(
                "px-4 py-2 rounded-full font-medium transition-all duration-200",
                subcategory.includes(id)
                  ? "bg-primary-yellow hover:bg-primary-yellow/90 text-black border-2 border-yellow-500"
                  : "border-gray-200 hover:border-gray-300"
              )}
            >
              {label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
