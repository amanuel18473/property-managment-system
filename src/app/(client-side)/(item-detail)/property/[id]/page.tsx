"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import { getPropertyById } from "@/services/property-service";
import NoDataAvailable from "@/components/NoDataAvailable";
import NavbarDetails from "@/components/details/navbar-details";
import RelatedList from "@/components/details/RelatedList";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { Property } from "@/types/property.type";
import { console } from "inspector";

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
        setError(err instanceof Error ? err.message : "Failed to fetch property details");
        setProperty(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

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
        address={property.address?.street || ""}
        city={property.address?.city || ""}
        area={property.squareArea}
        price={property.price.toString()}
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

