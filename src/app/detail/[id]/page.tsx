"use client";

import { useParams } from "next/navigation";
import { Overview } from "@/components/details/Overview";
import { PropertyGallery } from "@/components/details/DetailImage";
import { PropertyTabs } from "@/components/details/Tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { propertyItems } from "@/data/propertyData"; // temporary mock
import RelatedList from "@/components/details/RelatedList";
import NoDataAvailable from "@/components/NoDataAvailable";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id;

  const property = propertyItems.find((p) => p.id === id);

  if (!property) return <NoDataAvailable />;

  return (
    <div className="container mx-auto py-0 space-y-0  bg-gray-50">
      <PropertyGallery images={property.images} />
      <Overview property={property} />
      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <PropertyTabs property={property} />
        </div>
        <div className="w-1/4 pt-4">
          <ContactAgent agent={property.agent} />
        </div>
      </div>
      <div className="w-full pt-4">
        <RelatedList items={propertyItems} />
      </div>
    </div>
  );
} 