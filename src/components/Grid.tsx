"use client";

import { useRouter } from "next/navigation";
import PropertyCard from "./PropertyCard";

interface GridProps {
  items: Array<{
    id: string | number;
    title: string;
    price: string;
    status: string;
    imageUrl?: string[];
    location?: string;
    area: string | number;
    beds?: number;
    showers?: number;
  }>;
}

export default function Grid({ items }: GridProps) {
  const router = useRouter();
//"flex overflow-x-auto gap-8 pb-4 scrollbar-hide
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-15 flex overflow-x-auto gap-8 pb-4 scrollbar-hide">
      {items.map((item) => (
        <PropertyCard key={item.id} item={item} variant="grid" />
      ))}
    </div>
  );
}
