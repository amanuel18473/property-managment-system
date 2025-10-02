"use client";
import { cn } from "@/lib/utils";
import { CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { slugify } from "@/lib/slugify";
import { SubCategory } from "@/types/category.type";
import { useEffect } from "react";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function SubCategoriesFilterCard({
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
    <div className="flex ml-2 w-full sm:w-auto">
      
      <div className="w-full">
        <DropdownMenu>
          <DropdownMenuTrigger className="w-full">
            <button className="border w-full px-4 py-2.5 text-xs rounded-lg cursor-pointer">
              select subcategory
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {subCategories.map(({ id, name }) => (
              <DropdownMenuItem key={id}>
                <Button
                  key={id}
                  variant={
                    selectedSubCategories.find((s) => s.id === id)
                      ? "default"
                      : "outline"
                  }
                  onClick={() => handleSelectSubCategory({ id, name })}
                  className={cn(
                    "py-1 font-medium text-xs w-full transition-all duration-200",
                    selectedSubCategories.find((s) => s.id === id)
                      ? "bg-yellow-secondary hover:bg-yellow-secondary/70 text-black border-2 border-yellow-500"
                      : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  {name}
                </Button>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {/*<div className="flex flex-wrap gap-3">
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
      </div>*/}
    </div>
  );
}
