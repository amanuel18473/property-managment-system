import React from "react";
import { MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ItemDetailsProps {
  name: string;
  price: string;
  subcategoryName: string;
  city: string;
  updatedAt: string;
  createdAt: string;
}

export function ItemDetails({
  name,
  price,
  subcategoryName,
  city,
  updatedAt,
  createdAt,
}: ItemDetailsProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-bold text-primary-yellow mb-1">{name}</h2>
      <div className="flex items-center justify-between mb-2">
        <p className="text-lg font-semibold text-blue-600 mr-2">{price}</p>
        <p className="text-lg font-semibold text-blue-600 mr-2">
          {subcategoryName}
        </p>
      </div>

      <div className="flex items-center text-gray-500 gap-4 mt-2">
        <div className="flex items-center text-xs">
          <MapPin size={12} className="mr-1" />
          <span>{city}</span>
        </div>
        <div className="flex items-center text-xs text-muted-foreground">
          <Clock size={12} className="mr-1" />
          {/*<span>
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
            })}
          </span>*/}
        </div>
      </div>
    </div>
  );
}
