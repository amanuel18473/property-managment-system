"use client";
import FilterBadge from "./fliters-badge";
import { Button } from "../../../ui/button";
import { Card, CardContent } from "../../../ui/card";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import {
  conditionOptions,
  engineTypeOptions,
  fuelTypeOptions,
} from "@/components/layout/machinery-sidebar";
import { Category, SubCategory } from "@/types/category.type";
import { slugify } from "@/lib/slugify";

export default function ActiveFitersCard({
  categories,
  subCategories,
}: {
  categories: Category[];
  subCategories: SubCategory[];
}) {
  const {
    updateUrlParam,
    updateMultiUrlParams,
    clearFilters,
    allSelectedParams,
  } = useUpdateSearchParams();

  return (
    /*<Card>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-gray-500">
            Active Filters:
          </div>
          <div className="flex flex-wrap gap-2">
            {allSelectedParams.category !== "all" && (
              <FilterBadge
                label={
                  (categories &&
                    categories.length > 0 &&
                    categories.find(
                      (c) => slugify(c.name) === allSelectedParams.category
                    )?.name) ||
                  ""
                }
                onRemove={() =>
                  updateUrlParam(SearchFiltersParam.CATEGORY, "all")
                }
              />
            )}
            {allSelectedParams.subcategory.length != 0 &&
              subCategories &&
              subCategories.length > 0 &&
              subCategories.map(
                ({ id, name }) =>
                  allSelectedParams.subcategory.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={name}
                      onRemove={() =>
                        updateMultiUrlParams(
                          SearchFiltersParam.SUBCATEGORY,
                          name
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
                onRemove={() => updateUrlParam(SearchFiltersParam.TYPE, "buy")}
              />
            )}
            {allSelectedParams.location !== "all" && (
              <FilterBadge
                label={allSelectedParams.location}
                onRemove={() =>
                  updateUrlParam(SearchFiltersParam.LOCATION, "all")
                }
              />
            )}
            {allSelectedParams.manufacture !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacture}
                onRemove={() =>
                  updateUrlParam(SearchFiltersParam.MANUFACTURER, "all")
                }
              />
            )}
            {allSelectedParams.manufacturerCompany !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacturerCompany}
                onRemove={() =>
                  updateUrlParam(SearchFiltersParam.MANUFACTURER_COMPANY, "all")
                }
              />
            )}
            {allSelectedParams.manufacturedYear !== "all" && (
              <FilterBadge
                label={allSelectedParams.manufacturedYear}
                onRemove={() =>
                  updateUrlParam(SearchFiltersParam.MANUFACTURED_YEAR, "all")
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
                        updateMultiUrlParams(SearchFiltersParam.CONDITION, id)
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
                        updateMultiUrlParams(SearchFiltersParam.ENGINE_TYPE, id)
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
                        updateMultiUrlParams(SearchFiltersParam.FUEL_TYPE, id)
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
    </Card>*/

    <div className="">
      <Button
        variant="outline"
        onClick={clearFilters}
        className="w-20 text-xs px-5 cursor-pointer py-3 ml-2 sm:ml-3 text-red-500 border-red-300 hover:bg-red-50"
      >
        Clear All
      </Button>
    </div>
  );
}
