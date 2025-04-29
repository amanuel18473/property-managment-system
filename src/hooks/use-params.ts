"use client";

import { SearchFiltersParam } from "@/type/search-filters-param.enum";
import { useRouter, useSearchParams } from "next/navigation";

export function useUpdateSearchParams(basePath = "/machinery") {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Simple key-value update
  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.push(`${basePath}?${params.toString()}`);
  };

  // Multi-select behavior (add/remove values)
  const updateSubCategoryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    const currentValues = params.getAll(key);

    if (value === "all") {
      params.delete(key);
    } else {
      if (currentValues.includes(value)) {
        // Toggle off
        const updatedValues = currentValues.filter((v) => v !== value);
        params.delete(key);
        updatedValues.forEach((v) => params.append(key, v));
      } else {
        // Add new value
        params.append(key, value);
      }
    }

    router.push(`${basePath}?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(`${basePath}`);
  };
  const allSelectedParams = {
    category: searchParams.get(SearchFiltersParam.CATEGORY) || "all",
    subcategory: searchParams.getAll(SearchFiltersParam.SUBCATEGORY) || "all",
    type: searchParams.get(SearchFiltersParam.TYPE) || "buy",
    location: searchParams.get(SearchFiltersParam.LOCATION) || "all",
  };

  return {
    updateParam,
    updateSubCategoryParam,
    clearFilters,
    allSelectedParams,
  };
}
