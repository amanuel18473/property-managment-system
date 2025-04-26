"use client";

import { useParams } from "next/navigation";
import { Overview } from "@/components/details/Overview";
import { PropertyGallery } from "@/components/details/Gallery";
import { PropertyTabs } from "@/components/details/Tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { propertyItems } from "@/data/propertyData"; // temporary mock

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id;

  const property = propertyItems.find((p) => p.id === id);

  if (!property) return <div>Property not found</div>;

  return (
    <div className="container mx-auto py-0 space-y-0">
      <PropertyGallery images={property.images} />
      <Overview property={property} />
      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <PropertyTabs property={property} />
        </div>
        <div className="w-1/4">
          <ContactAgent agent={property.agent} />
        </div>
      </div>
    </div>
  );
} 