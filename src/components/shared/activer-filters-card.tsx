import FilterBadge from "./fliters-badge";
import { subCategories } from "./sub-category-filter-card";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { categories } from "./categories-filter-card";

export default function ActiveFitersCard(
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  },
  updateParam: (key: string, value: string) => void,
  updateSubCategoryParam: (key: string, value: string) => void,
  handleClearFilters: () => void
) {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-gray-500">
            Active Filters:
          </div>
          <div className="flex flex-wrap gap-2">
            {selected.category !== "all" && (
              <FilterBadge
                label={
                  categories.find((c) => c.id === selected.category)?.label
                }
                onRemove={() => updateParam("category", "all")}
              />
            )}
            {selected.subcategory.length != 0 &&
              subCategories.map(
                ({ id, label }) =>
                  selected.subcategory.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() => updateSubCategoryParam("subcategory", id)}
                    />
                  )
              )}
            {selected.type !== "buy" && (
              <FilterBadge
                label={
                  selected.type.charAt(0).toUpperCase() + selected.type.slice(1)
                }
                onRemove={() => updateParam("type", "buy")}
              />
            )}
            {selected.location !== "all" && (
              <FilterBadge
                label={selected.location}
                onRemove={() => updateParam("location", "all")}
              />
            )}
          </div>
          <Button
            variant="outline"
            onClick={handleClearFilters}
            className="text-sm text-red-500 border-red-300 hover:bg-red-50"
          >
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
