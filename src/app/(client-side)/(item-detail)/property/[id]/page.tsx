"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { useProperty } from "@/hooks/properties/useProperties";
import NoDataAvailable from "@/components/NoDataAvailable";
import NavbarDetails from "@/components/details/navbar-details";
import RelatedList from "@/components/details/RelatedList";
import { Skeleton } from "@/components/ui/skeleton";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id?.toString();

  const { data: property, isLoading, isError } = useProperty(id || "");

  if (isLoading) {
    return (
      <div className="container mx-auto py-0 space-y-0 bg-gray-50">
        <NavbarDetails />
        <div className="space-y-4">
          <Skeleton className="h-[400px] w-full" />
          <div className="px-10 mx-auto flex gap-6">
            <div className="w-3/4 space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="w-1/4">
              <Skeleton className="h-[200px] w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !property) {
    return <NoDataAvailable />;
  }

  return (
    <div className="container mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <ItemDetailImageOverview images={property.imageUrls || []} />
      <ItemDetailOverview
        address={property.address?.street || ""}
        city={property.address?.city || ""}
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
          {/* <ContactAgent agent={property.agency} /> */}
        </div>
      </div>
      <div className="w-full pt-4">
        <RelatedList property={property} />
      </div>
    </div>
  );
}

