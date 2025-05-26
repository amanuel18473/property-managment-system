"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useCategories } from "@/hooks/properties/useCategories";
import { Loader2 } from "lucide-react";

type CategoryFilterProps = {
  selectedCategory: string;
  onSelect: (category: string) => void;
};

export default function CategoryFilter({
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  const { data: categories, isLoading, error } = useCategories();

  return (
    <Card className="shadow-md">
      <CardContent className="pt-0">
        <h2
          className="text-xl font-semibold mb-1 cursor-pointer hover:text-primary-yellow transition-colors"
          onClick={() => onSelect("")}
        >
          Category
        </h2>
        {isLoading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-primary-yellow" />
          </div>
        ) : error ? (
          <div className="text-red-500 py-2">{error.message}</div>
        ) : (
          <div className="max-h-60 overflow-y-auto pr-1">
            <ul className="space-y-0">
              {(categories as { type: string; _id: string; name: string }[] | undefined)
                ?.filter((category) => category.type === "Property")
                .map((category) => {
                  const isSelected = selectedCategory === category._id;
                  console.log("Category:", category);
                  console.log("Selected Category:", selectedCategory);
                  return (
                    <li
                      key={`category-${category._id}`}
                      className={`cursor-pointer px-3 py-2 border-b 
                        ${
                          isSelected
                            ? "bg-primary-yellow text-white font-medium"
                            : "text-gray-700 hover:text-black hover:bg-gray-100"
                        }
                        transition-colors rounded-md`}
                      onClick={() => onSelect(category._id)}
                    >
                      {category.name}
                    </li>
                  );
                })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
