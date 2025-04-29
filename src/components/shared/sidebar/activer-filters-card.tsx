"use client";
import FilterBadge from "./fliters-badge";
import { subCategories } from "./sub-category-filter-card";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { categories } from "./categories-filter-card";
import { useUpdateSearchParams } from "@/hooks/use-params";

export default function ActiveFitersCard() {
  const {
    updateParam,
    updateSubCategoryParam,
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
                onRemove={() => updateParam("category", "all")}
              />
            )}
            {allSelectedParams.subcategory.length != 0 &&
              subCategories.map(
                ({ id, label }) =>
                  allSelectedParams.subcategory.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() => updateSubCategoryParam("subcategory", id)}
                    />
                  )
              )}
            {allSelectedParams.type !== "buy" && (
              <FilterBadge
                label={
                  allSelectedParams.type.charAt(0).toUpperCase() +
                  allSelectedParams.type.slice(1)
                }
                onRemove={() => updateParam("type", "buy")}
              />
            )}
            {allSelectedParams.location !== "all" && (
              <FilterBadge
                label={allSelectedParams.location}
                onRemove={() => updateParam("location", "all")}
              />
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
