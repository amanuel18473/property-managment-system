"use client";
import { cn } from "@/lib/utils";
import { CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { slugify } from "@/lib/slugify";
import { SubCategory } from "@/types/category.type";
import { Suspense, useEffect } from "react";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";

export function SubCategoriesFilterCardContent({
  subCategories,
}: {
  subCategories: SubCategory[];
}) {
  const { handleSelectSubCategory, selectedSubCategories } =
    useMachineryFilterContext();

  const searchParams = useSearchParams();

  useEffect(() => {
    const paramValues = searchParams.getAll(SearchFiltersParam.SUBCATEGORY);

    subCategories.forEach((sub) => {
      if (paramValues.includes(slugify(sub.name))) {
        handleSelectSubCategory({ id: sub.id, name: sub.name });
      }
    });
  }, []);

  return (
    <CardContent>
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Sub Categories
      </h3>
      <div className="flex flex-wrap gap-3">
        {subCategories.map(({ id, name }) => (
          <Button
            key={id}
            variant={
              selectedSubCategories.find((s) => s.id === id)
                ? "default"
                : "outline"
            }
            onClick={() => handleSelectSubCategory({ id, name })}
            className={cn(
              "px-6 py-1 rounded-full font-medium text-xs transition-all duration-200",
              selectedSubCategories.find((s) => s.id === id)
                ? "bg-yellow-secondary hover:bg-yellow-secondary/70 text-black border-2 border-yellow-500"
                : "border-gray-200 hover:border-gray-300"
            )}
          >
            {name}
          </Button>
        ))}
      </div>
    </CardContent>
  );
}

export default function SubCategoriesFilterCard({
  subCategories,
}: {
  subCategories: SubCategory[];
}) {
  return (
    <Suspense>
      <SubCategoriesFilterCardContent subCategories={subCategories} />
    </Suspense>
  );
}
