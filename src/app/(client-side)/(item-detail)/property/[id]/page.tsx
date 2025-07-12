"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { getPropertyById } from "@/services/property-service";
import NavbarDetails from "@/components/details/navbar-details";
import RelatedList from "@/components/details/RelatedList";
import { PropertyDetailSkeleton } from "@/components/skeletons/PropertyDetailSkeleton";
import { useEffect, useState } from "react";
import { Property } from "@/types/property.type";
import { User } from "@/types/user.type";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id?.toString();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const data = await getPropertyById(id);
        setProperty(data);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch property details"
        );
        setProperty(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (isLoading) {
    return <PropertyDetailSkeleton />;
  }

  if (error || !property) {
    return (
      <div className="container mx-auto py-0 space-y-0 bg-gray-50">
        <NavbarDetails />
        <div className="flex flex-col items-center justify-center min-h-[300px] p-6 text-center">
          <h2 className="text-2xl font-semibold text-red-600 mb-2">
            Failed to fetch property details
          </h2>
          <p className="text-gray-700 mb-4 max-w-md">
            {error || "Something went wrong. Please try again later."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <ItemDetailImageOverview images={property.imageUrls || []} />
      <ItemDetailOverview
        property={property}
        status={property.propertyStatus}
        address={property.address?.street || ""}
        city={property.address?.city || ""}
        area={property.squareArea}
        price={property.price.toString()}
        rating={""}
        views={0}
        title={property.name}
      />
      <div className="px-2 sm:px-4 md:px-6 lg:px-10 mx-auto flex flex-col lg:flex-row gap-4 lg:gap-6">
        <div className="w-full lg:w-3/4">
          <ItemDetailTabs item={property} />
        </div>
        <div className="w-full lg:w-1/4">
          <ContactAgent agent={property.agent as unknown as User} propertyId={property._id} />
        </div>
      </div>
      <div className="w-full pt-4">
        <RelatedList property={property} />
      </div>
    </div>
  );
}
