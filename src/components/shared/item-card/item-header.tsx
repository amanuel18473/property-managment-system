import React from "react";
import { Badge } from "@/components/ui/badge";

interface ItemHeaderProps {
  name: string;
  price: string;
  subCategory: string;
  availabilityType: string;
}

export function ItemHeader({
  name,
  price,
  subCategory,
  availabilityType,
}: ItemHeaderProps) {
  return (
    <>
      <div className="absolute top-4 left-4 z-10">
        <Badge
          variant="secondary"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 text-xs font-semibold rounded-full transition-all duration-300 shadow-md"
        >
          {availabilityType}
        </Badge>
      </div>

      {/* <div className="space-y-2">
        <h2 className="text-xl font-bold text-primary-yellow mb-1">{name}</h2>
        <div className="flex items-center justify-between mb-2">
          <p className="text-lg font-semibold text-blue-600 mr-2">{price}</p>
          <p className="text-lg font-semibold text-blue-600 mr-2">
            {subCategory}
          </p>
        </div>
      </div> */}
    </>
  );
}
