"use client";

import SubCategoriesFilterCard from "../shared/sidebar/sub-category-filter";
import CategoriesFilterCard from "../shared/sidebar/categories-filter";
import DropdownFilter, {
  DropDownItems,
} from "../shared/sidebar/dropdown-filter";
import ActiveFitersCard from "../shared/sidebar/activer-filters";
import BuyRentToggle from "../shared/sidebar/buy-rent-toggle";

import { useUpdateSearchParams } from "@/hooks/use-params";
import { Card } from "../ui/card";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import CheckboxFilter from "../shared/sidebar/checkbox-filter";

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
  const { allSelectedParams } = useUpdateSearchParams();

  const activeCategoryCount = Object.values(allSelectedParams).filter(
    (v) => v !== "all"
  ).length;
  return (
    <div className="relative flex flex-col p-4 overflow-y-auto h-full gap-6">
      {/* Categories */}
      <CategoriesFilterCard />

      <Card className="">
        {/* Type Toggle (Buy/Rent) */}
        <BuyRentToggle />

        {/* Subcategories */}
        <SubCategoriesFilterCard />

        {/* Locations */}
        <DropdownFilter
          title="Location"
          searchParam={SearchFiltersParam.LOCATION}
          items={locations}
        />
        {/* Manufacturer */}
        <DropdownFilter
          title="Manufacturer"
          searchParam={SearchFiltersParam.MANUFACTURER}
          items={manufacturers}
        />
        {/* Manufactured Year */}
        <DropdownFilter
          title="Manufactured Year"
          searchParam={SearchFiltersParam.MANUFACTURED_YEAR}
          items={manufacturedYears}
        />
        {/* Manufacturer Company */}
        <DropdownFilter
          title="Manufacturer Company"
          searchParam={SearchFiltersParam.MANUFACTURER_COMPANY}
          items={manufacturerCompanies}
        />

        {/* other filters to be included */}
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
      </Card>
      {/* Active Filters */}
      {activeCategoryCount > 0 && <ActiveFitersCard />}
    </div>
  );
}
