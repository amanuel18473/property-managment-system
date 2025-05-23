"use client";

import SubCategoriesFilterCard from "../shared/machinery-sidebar/sub-category-filter";
import CategoriesFilterCard from "../shared/machinery-sidebar/categories-filter";
import DropdownFilter, {
  DropDownItems,
} from "../shared/machinery-sidebar/dropdown-filter";
import ActiveFitersCard from "../shared/machinery-sidebar/activer-filters";
import BuyRentToggle from "../shared/machinery-sidebar/buy-rent-toggle";

import { useUpdateSearchParams } from "@/hooks/use-params";
import { Card } from "../ui/card";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import CheckboxFilter from "../shared/machinery-sidebar/checkbox-filter";
import { useCategoryList } from "@/hooks/machineries/useMachineryCategory";
import { useSearchParams } from "next/navigation";
import { slugify } from "@/lib/slugify";
import SubCategoriesFilterCardSkeleton from "../loading-skeleton/subcategories-fileter-loading-skeleton";
import CategoriesFilterCardSkeleton from "../loading-skeleton/categoris-filter-loading-skeleton";
import BuyRentToggleSkeleton from "../loading-skeleton/buy-or-rent-skeleton";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import { useEffect } from "react";
import { getAllCategories } from "@/services/category/machinery-category-service";
import axios from "axios";
import { axiosMachineryInstance } from "@/services/machinery-service";

export const locations: DropDownItems[] = [
  { id: "all", label: "Select Location" },
  { id: "Adama", label: "Adama" },
  { id: "Addis Ababa", label: "Addis Ababa" },
  { id: "Hawassa", label: "Hawassa" },
  { id: "Mekelle", label: "Mekelle" },
];

export const manufacturers: DropDownItems[] = [
  { id: "all", label: "Select Manufacturer" },
  { id: "CAT Excavator", label: "CAT Excavator" },
  { id: "CAT Excavator 2", label: "CAT Excavator 2" },
  { id: "CAT Excavator 3", label: "CAT Excavator 3" },
  { id: "CAT Excavator 4", label: "CAT Excavator 4" },
];

export const manufacturedYears: DropDownItems[] = [
  { id: "all", label: "Select Manufactured Year" },
  { id: "2023", label: "2023" },
  { id: "2022", label: "2022" },
  { id: "2021", label: "2021" },
  { id: "2020", label: "2020" },
];

export const manufacturerCompanies: DropDownItems[] = [
  { id: "all", label: "Select Manufacturer Company" },
  { id: "CAT", label: "CAT" },
  { id: "ABB", label: "ABB" },
  { id: "ABB2", label: "ABB2" },
  { id: "ABB3", label: "ABB3" },
];

export const conditionOptions = [
  { id: "poor", label: "Poor" },
  { id: "good", label: "Good" },
  { id: "perfect", label: "Perfect" },
];

export const engineTypeOptions = [
  { id: "automatic", label: "Automatic" },
  { id: "semi-automatic", label: "Semi Automatic" },
  { id: "manual", label: "Manual" },
];

export const fuelTypeOptions = [
  { id: "diesel", label: "Diesel" },
  { id: "benzene", label: "Benzene" },
];

export default function MachinerySidebar() {
  const { data: categoriesResponse, isLoading } = useCategoryList();
  const { allSelectedParams } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const selectedCategory =
    searchParams.get(SearchFiltersParam.CATEGORY) || "all";

  const activeCategoryCount = Object.values(allSelectedParams).filter(
    (v) => v !== "all"
  ).length;

  const matchedCategory = categoriesResponse?.data?.find(
    (category) => slugify(category.name) === selectedCategory
  );

  return (
    <div className="relative flex flex-col p-4 overflow-y-auto h-full gap-6">
      {isLoading ? (
        <CategoriesFilterCardSkeleton />
      ) : (
        categoriesResponse &&
        categoriesResponse?.data?.length > 0 && (
          <CategoriesFilterCard categories={categoriesResponse.data} />
        )
      )}

      <Card>
        {isLoading ? (
          <>
            <BuyRentToggleSkeleton />
            <SubCategoriesFilterCardSkeleton />
          </>
        ) : (
          <>
            <BuyRentToggle />
            {categoriesResponse?.data &&
              categoriesResponse.data.length > 0 &&
              categoriesResponse.data.map((category) =>
                slugify(category.name) === selectedCategory ? (
                  <SubCategoriesFilterCard
                    key={category.id}
                    subCategories={category.subCategories}
                  />
                ) : null
              )}
          </>
        )}

        {true && (
          <>
            <DropdownFilter
              title="Location"
              searchParam={SearchFiltersParam.LOCATION}
              items={locations}
            />
            <DropdownFilter
              title="Manufacturer"
              searchParam={SearchFiltersParam.MANUFACTURER}
              items={manufacturers}
            />
            <DropdownFilter
              title="Manufactured Year"
              searchParam={SearchFiltersParam.MANUFACTURED_YEAR}
              items={manufacturedYears}
            />
            <DropdownFilter
              title="Manufacturer Company"
              searchParam={SearchFiltersParam.MANUFACTURER_COMPANY}
              items={manufacturerCompanies}
            />
            <CheckboxFilter
              title="Condition"
              searchParam={SearchFiltersParam.CONDITION}
              items={conditionOptions}
            />
            <CheckboxFilter
              title="Engine Type"
              searchParam={SearchFiltersParam.ENGINE_TYPE}
              items={engineTypeOptions}
            />
            <CheckboxFilter
              title="Fuel Type"
              searchParam={SearchFiltersParam.FUEL_TYPE}
              items={fuelTypeOptions}
            />
          </>
        )}
      </Card>

      {!isLoading && activeCategoryCount > 0 && (
        <ActiveFitersCard
          categories={categoriesResponse?.data || []}
          subCategories={matchedCategory?.subCategories || []}
        />
      )}
    </div>
  );
}
