import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export const categories = [
  { id: "all", label: "All Categories" },
  { id: "agriculture", label: "Agriculture Machines" },
  { id: "construction", label: "Construction Machinery" },
  { id: "industrial", label: "Industrial Machinery" },
];
export default function CategoriesFilterCard({
  updateParam,
  selected,
}: {
  updateParam: (key: string, value: string) => void;
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  };
}) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="text-lg text-center font-semibold text-gray-800">
          Categories
        </h3>
        <ul className="space-y-2">
          {categories.map(({ id, label }) => (
            <div key={id}>
              <Button
                variant="outline"
                onClick={() => updateParam("category", id)}
                className={cn(
                  "w-full text-left py-3 transition-all duration-200",
                  selected.category === id
                    ? "bg-primary-yellow hover:bg-primary-yellow/70 text-black shadow transform scale-105"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                )}
              >
                {label}
              </Button>
            </div>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
