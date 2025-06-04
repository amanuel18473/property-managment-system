"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import NoDataAvailable from "@/components/NoDataAvailable";
import NavbarDetails from "@/components/details/navbar-details";
import RelatedList from "@/components/details/RelatedList";
import { PropertyDetailSkeleton } from "@/components/skeletons/PropertyDetailSkeleton";
import { useProperty } from "@/hooks/properties/useProperties";
import { User } from "@/types/user.type";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id?.toString();

  const { 
    data: property, 
    isLoading, 
    error 
  } = useProperty(id || "");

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
            {error instanceof Error ? error.message : "Something went wrong. Please try again later."}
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
        status={property.status}
        address={property.address?.street || ""}
        city={property.address?.city || ""}
        area={property.squareArea}
        price={property.price.toString()}
        rating={""}
        views={0}
        title={property.name}
      />
      <div className="px-4 sm:px-6 md:px-10 mx-auto flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-3/4">
          <ItemDetailTabs item={property} />
        </div>
        <div className="w-full lg:w-1/4">
          <ContactAgent agent={property.agent as unknown as User} />
        </div>
      </div>
      <div className="w-full pt-4">
        <RelatedList property={property} />
      </div>
    </div>
  );
}

