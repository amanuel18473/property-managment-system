"use client";
import FilterBadge from "./fliters-badge";
import { subCategories } from "./sub-category-filter";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { categories } from "./categories-filter";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import {
  conditionOptions,
  engineTypeOptions,
  fuelTypeOptions,
} from "@/components/layout/machinery-sidebar";

export default function ActiveFitersCard() {
  const {
    updateParam,
    updateMultiValueParam,
    clearFilters,
    allSelectedParams,
  } = useUpdateSearchParams();

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-gray-500">
            Active Filters:
          </div>
          <div className="flex flex-wrap gap-2">
            {allSelectedParams.category !== "all" && (
              <FilterBadge
                label={
                  categories.find((c) => c.id === allSelectedParams.category)
                    ?.label
                }
                onRemove={() => updateParam(SearchFiltersParam.CATEGORY, "all")}
              />
            )}
            {allSelectedParams.subcategory.length != 0 &&
              subCategories.map(
                ({ id, label }) =>
                  allSelectedParams.subcategory.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() =>
                        updateMultiValueParam(
                          SearchFiltersParam.SUBCATEGORY,
                          id
                        )
                      }
                    />
                  )
              )}
            {allSelectedParams.type !== "buy" && (
              <FilterBadge
                label={
                  allSelectedParams.type.charAt(0).toUpperCase() +
                  allSelectedParams.type.slice(1)
                }
                onRemove={() => updateParam(SearchFiltersParam.TYPE, "buy")}
              />
            )}
            {allSelectedParams.location !== "all" && (
              <FilterBadge
                label={allSelectedParams.location}
                onRemove={() => updateParam(SearchFiltersParam.LOCATION, "all")}
              />
            )}
            {allSelectedParams.manufacture !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacture}
                onRemove={() =>
                  updateParam(SearchFiltersParam.MANUFACTURER, "all")
                }
              />
            )}
            {allSelectedParams.manufacturerCompany !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacturerCompany}
                onRemove={() =>
                  updateParam(SearchFiltersParam.MANUFACTURER_COMPANY, "all")
                }
              />
            )}
            {allSelectedParams.manufacturedYear !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacturedYear}
                onRemove={() =>
                  updateParam(SearchFiltersParam.MANUFACTURED_YEAR, "all")
                }
              />
            )}

            {allSelectedParams.condition.length > 0 &&
              conditionOptions.map(
                ({ id, label }) =>
                  allSelectedParams.condition.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() =>
                        updateMultiValueParam(SearchFiltersParam.CONDITION, id)
                      }
                    />
                  )
              )}

            {allSelectedParams.engineType.length > 0 &&
              engineTypeOptions.map(
                ({ id, label }) =>
                  allSelectedParams.engineType.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() =>
                        updateMultiValueParam(
                          SearchFiltersParam.ENGINE_TYPE,
                          id
                        )
                      }
                    />
                  )
              )}

            {allSelectedParams.fuelType.length > 0 &&
              fuelTypeOptions.map(
                ({ id, label }) =>
                  allSelectedParams.fuelType.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() =>
                        updateMultiValueParam(SearchFiltersParam.FUEL_TYPE, id)
                      }
                    />
                  )
              )}
          </div>
          <Button
            variant="outline"
            onClick={clearFilters}
            className="text-sm text-red-500 border-red-300 hover:bg-red-50"
          >
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
