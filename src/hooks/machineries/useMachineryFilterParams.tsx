import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";

export function useMachineryFilterParams() {
  const searchParams = useSearchParams();

  const filters: Record<string, string | string[] | undefined> = {
    [SearchFiltersParam.TYPE]:
      searchParams.get(SearchFiltersParam.TYPE) || undefined,
    [SearchFiltersParam.LOCATION]:
      searchParams.get(SearchFiltersParam.LOCATION) || undefined,
    [SearchFiltersParam.MANUFACTURER]:
      searchParams.get(SearchFiltersParam.MANUFACTURER) || undefined,
    [SearchFiltersParam.MANUFACTURED_YEAR]:
      searchParams.get(SearchFiltersParam.MANUFACTURED_YEAR) || undefined,
    [SearchFiltersParam.MANUFACTURER_COMPANY]:
      searchParams.get(SearchFiltersParam.MANUFACTURER_COMPANY) || undefined,
    [SearchFiltersParam.CONDITION]:
      searchParams.get(SearchFiltersParam.CONDITION) || undefined,
    [SearchFiltersParam.ENGINE_TYPE]:
      searchParams.get(SearchFiltersParam.ENGINE_TYPE) || undefined,
    [SearchFiltersParam.FUEL_TYPE]:
      searchParams.get(SearchFiltersParam.FUEL_TYPE) || undefined,
  };

  return filters;
}
