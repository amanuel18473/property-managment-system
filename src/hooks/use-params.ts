"use client";

import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { useRouter, useSearchParams } from "next/navigation";

export function useUpdateSearchParams(basePath = "/machinery") {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateUrlParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value.includes("select")) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.replace(`${basePath}?${params.toString()}`);
  };

  const updateMultiUrlParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    const currentValues = params.getAll(key);

    if (value === "all") {
      params.delete(key);
    } else {
      if (currentValues.includes(value)) {
        const updatedValues = currentValues.filter((v) => v !== value);
        params.delete(key);
        updatedValues.forEach((v) => params.append(key, v));
      } else {
        params.append(key, value);
      }
    }

    router.replace(`${basePath}?${params.toString()}`);
  };

  const clearFilter = (searchParamKey: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete(searchParamKey);

    router.replace(`${basePath}?${params.toString()}`);
  };

  const clearFilters = () => {
    router.replace(`${basePath}`);
  };
  const allSelectedParams = {
    category: searchParams.get(SearchFiltersParam.CATEGORY) || "all",
    subcategory: searchParams.getAll(SearchFiltersParam.SUBCATEGORY) || "all",
    type: searchParams.get(SearchFiltersParam.TYPE) || "buy",
    location: searchParams.get(SearchFiltersParam.LOCATION) || "all",
    manufacture: searchParams.get(SearchFiltersParam.MANUFACTURER) || "all",
    manufacturedYear:
      searchParams.get(SearchFiltersParam.MANUFACTURED_YEAR) || "all",
    manufacturerCompany:
      searchParams.get(SearchFiltersParam.MANUFACTURER_COMPANY) || "all",
    condition: searchParams.get(SearchFiltersParam.CONDITION) || "all",
    engineType: searchParams.get(SearchFiltersParam.ENGINE_TYPE) || "all",
    fuelType: searchParams.get(SearchFiltersParam.FUEL_TYPE) || "all",
  };

  return {
    updateUrlParam,
    updateMultiUrlParams,
    clearFilters,
    allSelectedParams,
    clearFilter,
  };
}
