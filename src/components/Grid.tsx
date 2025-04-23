"use client";

import { Card, CardContent } from "@/components/ui/card";
import ImageCarousel from "./ImageCarousel";
import { PropertyItem } from "@/type/property";

export default function Grid({ items }: { items: PropertyItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <Card
          key={item.id}
          className="hover:shadow-xl transition-shadow duration-300 p-0"
        >
          <ImageCarousel images={item.imageUrl} />
          <CardContent className="p-4 space-y-2">
            <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>
            <p className="text-sm text-gray-500">{item.location}</p>
            <div className="flex justify-between text-sm text-gray-600">
              <span>{item.rooms} Rooms</span>
              <span>{item.beds} Beds</span>
              <span>{item.showers} Showers</span>
            </div>
            <div className="flex justify-between items-center text-sm font-medium mt-2">
              <span>{item.area} m²</span>
              <span className="text-orange-600">{item.price}</span>
            </div>
            <div className="mt-1 text-xs text-white bg-gray-700 w-fit px-3 py-1 rounded-full">
              {item.type}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
