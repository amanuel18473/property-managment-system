import { Card, CardContent } from "../ui/card";

export const locations = [
  { id: "all", label: "All Locations" },
  { id: "Adama", label: "Adama" },
  { id: "Addis Ababa", label: "Addis Ababa" },
  { id: "Hawassa", label: "Hawassa" },
  { id: "Mekelle", label: "Mekelle" },
];

export default function LocationsFilterCard({
  selected,
  updateParam,
}: {
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  };
  updateParam: (key: string, value: string) => void;
}) {
  return (
    <Card>
      <CardContent>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Location</h3>
        <div className="relative">
          <select
            value={selected.location}
            onChange={(e) => updateParam("location", e.target.value)}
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
