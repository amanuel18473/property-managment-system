"use client";
import { useUpdateSearchParams } from "@/hooks/use-params";
import { Card, CardContent } from "../../ui/card";
import { useSearchParams } from "next/navigation";
import { SearchFiltersParam } from "@/type/search-filters-param.enum";

export const locations = [
  { id: "all", label: "Select Location" },
  { id: "Adama", label: "Adama" },
  { id: "Addis Ababa", label: "Addis Ababa" },
  { id: "Hawassa", label: "Hawassa" },
  { id: "Mekelle", label: "Mekelle" },
];

export default function LocationsFilterCard() {
  const { updateParam } = useUpdateSearchParams();
  const searchParams = useSearchParams();
  const location = searchParams.get(SearchFiltersParam.LOCATION) || "all";
  return (
    <Card>
      <CardContent>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Location</h3>
        <div className="relative">
          <select
            value={location}
            onChange={(e) =>
              updateParam(SearchFiltersParam.LOCATION, e.target.value)
            }
            className="appearance-none w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm bg-white font-medium text-gray-700 focus:border-primary-yellow focus:ring focus:ring-yellow-200"
          >
            {locations.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
            ▼
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
