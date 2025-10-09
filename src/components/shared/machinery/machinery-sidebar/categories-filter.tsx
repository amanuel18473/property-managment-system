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
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

export default function CategoriesFilterCard({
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
    /*<Card className="flex">
      <CardContent className="space-y-2">
        <h3 className="text-xs text-center font-semibold text-gray-800">
          Categories
        </h3>
        <ul className="space-y-2">
          {categories.map(({ id, name }) => (
            <Button
              key={id}
              variant="outline"
              onClick={() => handleSelectCategory({ id, name })}
              className={cn(
                "py-1 transition-all duration-200 justify-start text-xs text-start ",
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
    </Card>*/
    <div>
      
      
        <div>
        <DropdownMenu>
      <DropdownMenuTrigger className="w-auto  rounded-md border px-4 py-2.5 text-xs space-y-1">
        Select Category
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full shadow-lg  text-xs rounded-md ">
        
        
        {categories.map(({ id, name }) => (
          <DropdownMenuItem
          className="text-xs px-3 py-2"
            key={id}
            onClick={() => handleSelectCategory({ id, name })}
          >
            {name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
        
     
    
    </div>
  

    
  );
}
