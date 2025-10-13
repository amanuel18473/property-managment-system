"use client";

import PropertyCard from "./PropertyCard";
import { Property } from "../types/property.type";

interface GridProps {
  items: Property[];
}

export default function Grid({ items }: GridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 px-2 sm:px-4 md:px-6 py-3 sm:py-4 overflow-x-auto scrollbar-hide">
      {items.map((item,index) => (
        <PropertyCard key={index} item={item} variant="grid" />
      ))}
    </div>
  );
}
