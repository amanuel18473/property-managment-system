"use client";
import { Card, CardContent } from "@/components/ui/card";

type CategoryFilterProps = {
  selectedCategory: string;
  onSelect: (category: string) => void;
};

const categories = [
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
    <Card className="shadow-md">
      <CardContent className="pt-0">
        <h2 
          className="text-xl font-semibold mb-1 cursor-pointer hover:text-primary-yellow transition-colors"
          onClick={() => onSelect("")}
        >
          Category
        </h2>
        <ul className="space-y-0">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;

            return (
              <li
                key={`category-${category}`}
                className={`
                  cursor-pointer px-3 py-2 border-b 
                  ${isSelected 
                    ? "bg-primary-yellow text-white font-medium" 
                    : "text-gray-700 hover:text-black hover:bg-gray-100"}
                  transition-colors rounded-md
                `}
                onClick={() => onSelect(category)}
              >
                {category}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
