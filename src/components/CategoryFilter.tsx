"use client";
import { Card, CardContent } from "@/components/ui/card";

type CategoryFilterProps = {
  selectedCategory: string;
  onSelect: (category: string) => void;
};

const categories = [
  "All",
  "Residential Homes",
  "Commercial Properties",
  "Town Houses",
  "Apartment Complexes",
  "Offices",
  "Condominiums",
  "Private Condominiums",
];

export default function CategoryFilter({
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <h2 className="text-xl font-semibold mb-4">Category</h2>
        <ul className="space-y-2">
          {categories.map((category) => (
            <li
              key={`category-${category}`}
              className={`cursor-pointer ${
                selectedCategory === category
                  ? "text-black font-semibold"
                  : "text-gray-700 hover:text-black"
              }`}
              onClick={() => onSelect(category === "All" ? "" : category)}
            >
              • {category}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
