"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { propertyItems } from "@/data/propertyData"; // temporary mock
import RelatedList from "@/components/details/RelatedList";
import NoDataAvailable from "@/components/NoDataAvailable";
import NavbarDetails from "@/components/details/navbar-details";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id?.toString(); // Ensure id is a string

  const property = propertyItems.find((p) => p.id.toString() === id); // Normalize both sides

  if (!property) return <NoDataAvailable />;

  return (
    <div className="container mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <ItemDetailImageOverview images={property.images} />
      <ItemDetailOverview
        address={property.address}
        city={property.city}
        area={property.area + ""}
        price={property.price}
        rating={property.rating + ""}
        views={property.views}
        title={property.title}
      />
      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <ItemDetailTabs item={property} />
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

