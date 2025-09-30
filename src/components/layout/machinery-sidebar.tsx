"use client";

import SubCategoriesFilterCard from "../shared/machinery/machinery-sidebar/sub-category-filter";
import CategoriesFilterCard from "../shared/machinery/machinery-sidebar/categories-filter";
import DropdownFilter, {
  DropDownItems,
} from "../shared/machinery/machinery-sidebar/dropdown-filter";
import ActiveFitersCard from "../shared/machinery/machinery-sidebar/activer-filters";
import BuyRentToggle from "../shared/machinery/machinery-sidebar/buy-rent-toggle";

import { useUpdateSearchParams } from "@/hooks/use-params";
import { Card } from "../ui/card";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import CheckboxFilter from "../shared/machinery/machinery-sidebar/checkbox-filter";
import { useCategoryList } from "@/hooks/machineries/useMachineryCategory";
import { useSearchParams } from "next/navigation";
import { slugify } from "@/lib/slugify";
import SubCategoriesFilterCardSkeleton from "../loading-skeleton/subcategories-fileter-loading-skeleton";
import CategoriesFilterCardSkeleton from "../loading-skeleton/categoris-filter-loading-skeleton";
import BuyRentToggleSkeleton from "../loading-skeleton/buy-or-rent-skeleton";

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

export default function MachinerySidebarContent() {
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

  if (false)
    return (
      <div className="relative w-full flex flex-col p-3 sm:p-4 lg:p-6 gap-4 sm:gap-6 h-full">
        {isLoading ? (
          <CategoriesFilterCardSkeleton />
        ) : (
          categoriesResponse &&
          categoriesResponse?.data?.length > 0 && (
            <div className="w-full">
              <CategoriesFilterCard categories={categoriesResponse.data} />
            </div>
          )
        )}

        <Card className="w-full">
          {isLoading ? (
            <div className="p-4 space-y-4">
              <BuyRentToggleSkeleton />
              <SubCategoriesFilterCardSkeleton />
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              <div className="w-full">
                <BuyRentToggle />
              </div>

              {categoriesResponse?.data &&
                categoriesResponse.data.length > 0 &&
                categoriesResponse.data.map((category) =>
                  slugify(category.name) === selectedCategory ? (
                    <div key={category.id} className="w-full">
                      <SubCategoriesFilterCard
                        subCategories={category.subCategories}
                      />
                    </div>
                  ) : null
                )}

              {!isLoading && (
                <div className="space-y-4 sm:space-y-5">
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
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Active Filters */}
        {!isLoading && activeCategoryCount > 0 && (
          <div className="w-full">
            <ActiveFitersCard
              categories={categoriesResponse?.data || []}
              subCategories={matchedCategory?.subCategories || []}
            />
          </div>
        )}
      </div>
    );

  return (
    <div className=" w-full flex sm:flex-row flex-col overflow-x-auto  p-3 sm:p-4 lg:p-6 gap-2 sm:gap-6">
      {isLoading ? (
        <CategoriesFilterCardSkeleton />
      ) : (
        categoriesResponse &&
        categoriesResponse?.data?.length > 0 && (
          <div className="flex flex-col gap-y-4">
            <CategoriesFilterCard categories={categoriesResponse.data} />
            {/* Active Filters */}
            {!isLoading && activeCategoryCount > 0 && (
              <div className=" w-full sm:w-auto">
                <ActiveFitersCard
                  categories={categoriesResponse?.data || []}
                  subCategories={matchedCategory?.subCategories || []}
                />
              </div>
            )}
          </div>
        )
      )}

      <Card className="">
        {isLoading ? (
          <div className="p-2 space-y-4">
            <BuyRentToggleSkeleton />
            <SubCategoriesFilterCardSkeleton />
          </div>
        ) : (
          <div className="flex flex-wrap space-y-2 sm:space-y-4">
            <div className="">
              <BuyRentToggle />
            </div>

            {categoriesResponse?.data &&
              categoriesResponse.data.length > 0 &&
              categoriesResponse.data.map((category) =>
                slugify(category.name) === selectedCategory ? (
                  <div key={category.id} className="ml-4">
                    <SubCategoriesFilterCard
                      subCategories={category.subCategories}
                    />
                  </div>
                ) : null
              )}

            {!isLoading && (
              <div className="flex flex-wrap gap-x-1  w-full space-y-2 sm:space-y-2">
                {/*<DropdownFilter
                  title="Location"
                  searchParam={SearchFiltersParam.LOCATION}
                  items={locations}
                />*/}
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
                {/*<DropdownFilter
                  title="Manufacturer Company"
                  searchParam={SearchFiltersParam.MANUFACTURER_COMPANY}
                  items={manufacturerCompanies}
                />*/}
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
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
