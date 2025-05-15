"use client";

import { useUpdateSearchParams } from "@/hooks/use-params";
import { CardContent } from "../../ui/card";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type DropDownItems = {
  id: string;
  label: string;
};

export default function DropdownFilter({
  title,
  items,
  searchParam,
}: {
  title: string;
  items: DropDownItems[];
  searchParam: SearchFiltersParam;
}) {
  const { updateUrlParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const selectedItem = searchParams.get(searchParam) || "all";

  return (
    <CardContent>
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <Select
        value={selectedItem}
        onValueChange={(value) => updateUrlParam(searchParam, value)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          {items.map(({ id, label }) => (
            <SelectItem key={id} value={id}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </CardContent>
  );
}
