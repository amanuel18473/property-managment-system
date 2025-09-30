"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import { slugify } from "@/lib/slugify";
import { CardContent } from "@/components/ui/card";

export type DropDownItems = {
  id: string;
  label: string;
};

function DropdownFilter({
  title,
  items,
  searchParam,
}: {
  title: string;
  items: DropDownItems[];
  searchParam: SearchFiltersParam;
}) {
  const searchParams = useSearchParams();
  const selectedParam = searchParams.get(searchParam) || "all";

  const { handleSelectDropDownItem } = useMachineryFilterContext();

  useEffect(() => {
    items.find((item) => {
      if (slugify(item.label) === selectedParam) {
        if (item.id === "all") {
          handleSelectDropDownItem({
            searchParamKey: searchParam,
            value: undefined,
          });
          return;
        }
        handleSelectDropDownItem({
          searchParamKey: searchParam,
          value: item.label,
        });
      }
    });
  }, []);

  return (
    <CardContent >
      <h3 className="text-xs  font-semibold mb-4 text-gray-800">{title}</h3>
      <Select
        value={selectedParam == "all" || "" ? items[0].label : selectedParam}
        onValueChange={(value) => {
          if (value === items[0].label || value === "all") {
            handleSelectDropDownItem({
              searchParamKey: searchParam,
              value: undefined,
            });
            return;
          }
          handleSelectDropDownItem({
            searchParamKey: searchParam,
            value,
          });
        }}
      >
        <SelectTrigger className="text-xs">
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.id} value={item.label}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </CardContent>
  );
}

export default DropdownFilter;
