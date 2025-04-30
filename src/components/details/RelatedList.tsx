"use client";

import PropertyCard from "../PropertyCard";
import { PropertyItemss } from "@/type/property";

export default function RelatedList({ items }: { items: PropertyItemss[] }) {
  return (
    <div className="w-full px-20">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Related Items</h2>
      <div className="flex overflow-x-auto gap-8 pb-4 scrollbar-hide">
        {items.map((item) => (
          <PropertyCard key={item.id} item={item} variant="list" />
        ))}
      </div>
    </div>
  );
}
