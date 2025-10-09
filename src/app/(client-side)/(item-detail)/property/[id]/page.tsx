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
import Contactform from "@/app/(client-side)/property/contact_us_form";
import Image from "next/image";
import TrustMap from "@/app/(client-side)/property/trust_tech_map_location";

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
    <div className="flex flex-col mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <div className="flex flex-col w-full">
      <ItemDetailImageOverview images={property.imageUrls || []} />
      </div>
      <div className="flex flex-col -mt-20 z-50 w-full ">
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
      </div>
      <div className="px-2 mt-10 w-full sm:px-4 md:px-6 lg:px-10 mx-auto flex flex-col lg:flex-row gap-4 lg:gap-6">
        <div className="w-full">
          <ItemDetailTabs item={property} />
        </div>
        {/*<div className="w-full lg:w-1/4">
          <ContactAgent agent={property.agent as unknown as User} propertyId={property._id} />
        </div>*/}
      </div>
      <div className="flex flex-col px-4 sm:grid sm:grid-cols-2 mt-20 mb-10">
        <div className="w-full px-5 py-3 h-105 overflow-y-auto text-sm"><h1 className="font-semibold text-xl mb-8">Property details</h1>
        <div>
          <div
              className="prose prose-gray max-w-none text-xs sm:text-base md:text-xs"
              dangerouslySetInnerHTML={{
                __html: property.description
                  .split("\n")
                  .map((p: string) => `<p class=\"mb-2 sm:mb-4\">${p}</p>`)
                  .join(""),
              }}
            />
          </div></div>
        <div className="rounded-xl px-5 py-3"><img className="w-full h-[400px]  rounded-xl"  src={property.imageUrls[0].url.toString()} alt="Property image" /></div>
      </div>
      {property.mapUrl&&<TrustMap mapurl={property.mapUrl} />}
      
      <div className="grid grid-cols-1 sm:grid-cols-3 items-start mt-10 justify-center">
              <div className="col-span-1 justify-center mt-20 ml-10">
                <h1 className="font-bold text-lg">
                  WE’D LOVE TO Hear From You,contact us!
                </h1>
              </div>
              <div className="col-span-2 items-end justify-end ">
                <Contactform itemType="Property" propertyId={id} />
              </div>

              
            </div>
            <div className="w-full pt-4">
        <RelatedList property={property} />
      </div>
            <TrustMap/>
    </div>
  );
}
