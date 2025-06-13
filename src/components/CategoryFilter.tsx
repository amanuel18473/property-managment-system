"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useCategories } from "@/hooks/properties/useCategories";
import CategoryFilterSkeleton from "./skeletons/CategoryFilterSkeleton";

type CategoryFilterProps = {
  selectedCategory: string;
  onSelect: (category: string) => void;
};

export default function CategoryFilter({
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  const { data, isLoading, error } = useCategories();
  const categories = Array.isArray(data) ? data : [];

  if (isLoading) {
    return <CategoryFilterSkeleton />;
  }

  if (error) {
    return (
      <CardContent className="pt-0">
        <div className="text-red-500 py-2">{error.message}</div>
      </CardContent>
    );
  }

  return (
    <CardContent className="pt-0">
      <h2
        className="text-xl font-semibold mb-1 cursor-pointer hover:text-primary-yellow transition-colors"
        onClick={() => onSelect("")}
      >
        Category
      </h2>
      <div className="max-h-60 overflow-y-auto pr-1">
        <ul className="space-y-0">
          {categories.map((category) => {
            const isSelected = selectedCategory === category._id;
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
    </CardContent>
  );
}
