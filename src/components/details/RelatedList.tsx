"use client";

import PropertyCard from "../PropertyCard";
import { Property } from "@/types/property.type";
import { usePropertiesByCategory } from "@/hooks/properties/useProperties";
import RelatedListSkeleton from "../skeletons/RelatedListSkeleton";

type RelatedListProps = {
  property: Property;
};

export default function RelatedList({ property }: RelatedListProps) {
  const categoryId = typeof property.category === 'string' 
    ? property.category 
    : property.category?.id;

  const { data: items = [], isLoading } = usePropertiesByCategory(categoryId||"");
  
  // Exclude the current property and limit to 5
  const relatedItems = items.filter((item) => item.id !== property.id).slice(0, 5);

  if (isLoading) {
    return <RelatedListSkeleton />;
  }

  // Don't show the related list if there are no related items
  if (relatedItems.length === 0) {
    return null;
  }

  return (
    <div className="w-full px-20">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Related Items
      </h2>
      <div className="flex overflow-x-auto gap-8 pb-4 scrollbar-hide">
        {relatedItems.map((item) => (
          <PropertyCard key={item.id} item={item} variant="list" />
        ))}
      </div>
    </div>
  );
}
