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
    <div className="pt-0">

      <div>
        <select defaultValue={""} onChange={(e) => onSelect(e.target.value)} className="text-xs px-4 py-2 rounded-sm border border-gray-400 select:border-purple-700 select:border-2">
          <option value="" disabled>select category</option>
          {categories.map((c,index)=><option key={index} value={c._id}>{c.name}</option>)}
          
          
        </select>
      </div>

    </div>
  );
}
