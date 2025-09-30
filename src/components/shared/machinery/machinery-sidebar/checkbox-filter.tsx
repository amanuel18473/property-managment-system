"use client";

import { useSearchParams } from "next/navigation";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";

export type CheckboxItem = {
  id: string;
  label: string;
};

export default function CheckboxFilter({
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
      <h3 className="text-xs font-medium mb-4 text-gray-800">{title}</h3>
      <div className="flex flex-wrap gap-4 border p-2 rounded-sm px-3 ">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <button
              
              className="text-xs  font-bold text-gray-700 cursor-pointer"
            >select {title}</button>
          </DropdownMenuTrigger>
          <DropdownMenuContent  className="w-56 shadow-lg rounded-lg space-y-2">
        {items.map(({ id, label }) => (
          <div key={id} className="flex items-center gap-x-1 p-2 bg-white rounded-lg">
            <DropdownMenuItem key={id}>
              <div className="flex flex-wrap gap-y-5 gap-x-1">
            <Checkbox
              id={id}
              checked={selected.includes(id)}
              onCheckedChange={() => handleChange(id)}
              className="border cursor-pointer border-primary-yellow  data-[state=checked]:bg-primary-yellow data-[state=checked]:border-primary-yellow data-[state=checked]:text-white transition-colors duration-200"
            />
            <Label
              htmlFor={id}
              className="text-xs font-medium text-gray-700 cursor-pointer"
            >
              {label}
            </Label>
            </div>
            </DropdownMenuItem>
          </div>
        ))}
        </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </CardContent>
  );
}
