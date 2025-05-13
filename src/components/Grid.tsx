"use client";

import PropertyCard from "./PropertyCard";
import { Property } from "../types/property.type";

interface GridProps {
  items: Property[];
}

export default function Grid({ items }: GridProps) {

  return (
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-15 overflow-x-auto pb-4 scrollbar-hide">
  {items.map((item) => (
        <PropertyCard key={item.id} item={item} variant="grid" />
      ))}
    </div>
  );
}
