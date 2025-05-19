"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { slugify } from "@/lib/slugify";
import { useUpdateSearchParams } from "@/hooks/use-params";

type Category = { id: string; name: string };
type SubCategory = { id: string; name: string };

type MachineryFilterContextType = {
  selectedCategory?: Category;
  selectedSubCategories: SubCategory[];
  selectedDropDownItems: Record<string, string>;
  handleSelectCategory: (category: Category) => void;
  handleSelectSubCategory: (sub: SubCategory) => void;
  handleSelectDropDownItem: ({
    searchParamKey,
    value,
  }: {
    searchParamKey: string;
    value?: string;
  }) => void;
};

const MachineryFilterContext = createContext<
  MachineryFilterContextType | undefined
>(undefined);

export const MachineryFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { updateMultiUrlParams, updateUrlParam, clearFilter } =
    useUpdateSearchParams();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<
    Category | undefined
  >();
  const [selectedSubCategories, setSelectedSubCategories] = useState<
    SubCategory[] | []
  >([]);

  const [selectedDropDownItems, setSelectedDropDownItems] = useState<{
    [key: string]: string;
  }>({});

  const handleSelectCategory = (category: Category) => {
    router.replace(
      `machinery?${SearchFiltersParam.CATEGORY}=${slugify(category.name)}`
    );
    setSelectedSubCategories([]);
    setSelectedCategory(category);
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

  const handleSelectDropDownItem = ({
    searchParamKey,
    value,
  }: {
    searchParamKey: string;
    value?: string;
  }) => {
    setSelectedDropDownItems((prev) => {
      console.log("selectedDropDownItems", prev);
      if (!value) {
        const { [searchParamKey]: __, ...rest } = prev;
        console.log("rest", __);
        return rest;
      }
      if (!prev)
        return {
          [searchParamKey]: value,
        };

      return {
        ...prev,
        [searchParamKey]: value,
      };
    });
    if (value) {
      updateUrlParam(searchParamKey, value);
    } else clearFilter(searchParamKey);
  };

  const value = {
    selectedCategory,
    selectedSubCategories,
    handleSelectCategory,
    handleSelectSubCategory,
    selectedDropDownItems,
    handleSelectDropDownItem,
  };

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
