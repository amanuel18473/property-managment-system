import React from "react";
import { MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ItemDetailsProps {
  location: string;
  updatedAt: string;
}

export function ItemDetails({ location, updatedAt }: ItemDetailsProps) {
  return (
    <div className="flex items-center text-gray-500 gap-4 mt-2">
      <div className="flex items-center text-xs">
        <MapPin size={12} className="mr-1" />
        <span>{location}</span>
      </div>
      <div className="flex items-center text-xs text-muted-foreground">
        <Clock size={12} className="mr-1" />
        <span>
          {formatDistanceToNow(new Date(updatedAt), {
            addSuffix: true,
          })}
        </span>
      </div>
    </div>
  );
}
