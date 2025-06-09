"use client";
import { cn } from "@/lib/utils";
import { Button } from "../../../ui/button";
import { Card, CardContent } from "../../../ui/card";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { Category } from "@/types/category.type";
import { slugify } from "@/lib/slugify";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import { Suspense, useEffect } from "react";

export function CategoriesFilterCardContent({
  categories,
}: {
  categories: Category[];
}) {
  const { handleSelectCategory } = useMachineryFilterContext();
  const searchParams = useSearchParams();
  const selectedCategory =
    searchParams.get(SearchFiltersParam.CATEGORY) || "all";

  useEffect(() => {
    const catName = searchParams.get(SearchFiltersParam.CATEGORY);

    if (catName) {
      const cat = categories.find((cat) => slugify(cat.name) === catName);

      if (cat) {
        handleSelectCategory({ id: cat.id, name: cat.name });
      }
    }
  }, []);

  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="text-lg text-center font-semibold text-gray-800">
          Categories
        </h3>
        <ul className="space-y-2">
          {categories.map(({ id, name }) => (
            <Button
              key={id}
              variant="outline"
              onClick={() => handleSelectCategory({ id, name })}
              className={cn(
                "w-full py-3 transition-all duration-200 justify-start text-start ",
                selectedCategory === slugify(name)
                  ? "bg-yellow-secondary hover:bg-yellow-secondary/70 text-black shadow"
                  : "bg-gray-50 hover:bg-gray-100 text-gray-700"
              )}
            >
              {name}
            </Button>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function CategoriesFilterCard({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <Suspense fallback={null}>
      <CategoriesFilterCardContent categories={categories} />
    </Suspense>
  );
}
