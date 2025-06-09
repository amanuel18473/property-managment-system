"use client";

import { useSearchParams } from "next/navigation";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { Suspense } from "react";

export type CheckboxItem = {
  id: string;
  label: string;
};

export function CheckboxFilterContent({
  title,
  searchParam,
  items,
}: {
  title: string;
  searchParam: SearchFiltersParam;
  items: CheckboxItem[];
}) {
  const { updateUrlParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const selected = searchParams.get(searchParam)?.split(",") ?? [];

  const handleChange = (id: string) => {
    const updated = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];

    updateUrlParam(searchParam, updated.length ? updated.join(",") : "all");
  };

  return (
    <CardContent>
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="flex flex-wrap gap-4">
        {items.map(({ id, label }) => (
          <div key={id} className="flex items-center space-x-2">
            <Checkbox
              id={id}
              checked={selected.includes(id)}
              onCheckedChange={() => handleChange(id)}
              className="border border-primary-yellow  data-[state=checked]:bg-primary-yellow data-[state=checked]:border-primary-yellow data-[state=checked]:text-white transition-colors duration-200"
            />
            <Label
              htmlFor={id}
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              {label}
            </Label>
          </div>
        ))}
      </div>
    </CardContent>
  );
}

export default function CheckboxFilter({
  title,
  searchParam,
  items,
}: {
  title: string;
  searchParam: SearchFiltersParam;
  items: CheckboxItem[];
}) {
  return (
    <Suspense fallback={null}>
      <CheckboxFilterContent
        title={title}
        searchParam={searchParam}
        items={items}
      />
    </Suspense>
  );
}
