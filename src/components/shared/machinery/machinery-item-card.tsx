import { Badge } from "@/components/ui/badge";

import { Card, CardContent } from "../../ui/card";

import { MachineryItem } from "@/types/machinery.type";
import { ItemDetails } from "./item-card/item-details";
import { ItemActions } from "./item-card/item-actions";
import { MachineryImageCarousel } from "./item-card/image-carousel";
import { useEffect } from "react";

export default function ItemCard({ item }: { item: MachineryItem }) {
  useEffect(() => {
    console.log("Rendering ItemCard for item:", item);
  }, []);
  
  return (
    <Card className="group relative w-79 max-md:w-sm m-0 p-0 overflow-hidden rounded-md transition-all duration-300 border border-gray-200 shadow hover:shadow-xl">
      <div className="absolute top-4 left-4 z-10">
        <Badge
          variant="secondary"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 text-xs font-semibold rounded-full transition-all duration-300 shadow-md"
        >
          {item.availabilityType}
        </Badge>
      </div>

      <MachineryImageCarousel alt={item.name} images={item.imageUrls || []} />

      <CardContent className="p-5 pt-0 flex flex-col h-full">
        <ItemDetails
          city={item.address?.city}
          name={item.name}
          price={Number(item.price).toLocaleString()}
          subcategoryName={item.subcategory?.name}
          updatedAt={item.updatedAt}
          createdAt={item.createdAt}
        />

        <div className="flex-grow" />

        <ItemActions
          id={item._id}
          name={item.name}
          isAddedToCart={item.isAddedToCart}
          isBookmarked={item.isBookmarked}
        />
      </CardContent>
    </Card>
  );
}
