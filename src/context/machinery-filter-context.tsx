"use client";

import { createContext, useContext, useState, useMemo, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { slugify } from "@/lib/slugify";
import { useUpdateSearchParams } from "@/hooks/use-params";

type Category = { id: string; name: string };
type SubCategory = { id: string; name: string };

type MachineryFilterContextType = {
  selectedCategory?: Category;
  selectedSubCategories: SubCategory[];
  handleSelectCategory: (category: Category) => void;
  handleSelectSubCategory: (sub: SubCategory) => void;
};

const MachineryFilterContext = createContext<
  MachineryFilterContextType | undefined
>(undefined);

export const MachineryFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { updateUrlParam, updateMultiUrlParams } = useUpdateSearchParams();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<
    Category | undefined
  >();
  const [selectedSubCategories, setSelectedSubCategories] = useState<
    SubCategory[] | []
  >([]);

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    updateUrlParam(SearchFiltersParam.CATEGORY, slugify(category.name));
  };

  const handleSelectSubCategory = (sub: SubCategory) => {
    setSelectedSubCategories((prev) => {
      const isSelected = prev.some((s) => s.id === sub.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== sub.id);
      } else {
        return [...prev, sub];
      }
    });
    updateMultiUrlParams(SearchFiltersParam.SUBCATEGORY, slugify(sub.name));
  };

  const value = useMemo(
    () => ({
      selectedCategory,
      selectedSubCategories,
      handleSelectCategory,
      handleSelectSubCategory,
    }),
    [selectedCategory, selectedSubCategories]
  );

  return (
    <MachineryFilterContext.Provider value={value}>
      {children}
    </MachineryFilterContext.Provider>
  );
};

export const useMachineryFilterContext = () => {
  const context = useContext(MachineryFilterContext);
  if (!context)
    throw new Error(
      "useFilterContext must be used within MachineryFilterProvider"
    );
  return context;
};
