"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { getPropertyById } from "@/services/property-service";
import { Property } from "@/types/property.type";
import NoDataAvailable from "@/components/NoDataAvailable";
import NavbarDetails from "@/components/details/navbar-details";
import RelatedList from "@/components/details/RelatedList";
import { propertyItems } from "@/data/propertyData";
import { usePropertiesByCategory } from "@/hooks/properties/useProperties";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id?.toString(); // Ensure id is a string

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getPropertyById(id)
      .then((data) => setProperty(data))
      .catch(() => setError("Failed to fetch property details"))
      .finally(() => setLoading(false));
  }, [id]);
  const categoryId = property && property.category ? property.category.id : "";
  const { data: relatedItems = [] } = usePropertiesByCategory(categoryId);

  // Filter out current property and limit to 5
  const filteredRelatedItems = relatedItems
    .filter((item) => item._id !== id)
    .slice(0, 5);

  if (loading) return <div className="py-10 text-center">Loading...</div>;
  if (error || !property) return <NoDataAvailable />;

  return (
    <div className="container mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <ItemDetailImageOverview images={property.images} />
      <ItemDetailOverview
        address={property.address?.street}
        city={property.address?.city}
        area={property.area + ""}
        price={property.price + ""}
        rating={""}
        views={0}
        title={property.name}
      />
      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <ItemDetailTabs item={property} />
        </div>
        <div className="w-1/4">
          <ContactAgent agent={property.agency} />
        </div>
      </div>
      {filteredRelatedItems.length > 0 && (
        <div className="w-full pt-4">
          <RelatedList items={filteredRelatedItems} />
        </div>
      )}
    </div>
  );
}

