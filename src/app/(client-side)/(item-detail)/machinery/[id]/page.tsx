"use client";

import { useParams } from "next/navigation";

import NoDataAvailable from "@/components/NoDataAvailable";
import ItemCard from "@/components/shared/item-card";
import {
  useMachinery,
  useMachineryList,
} from "@/hooks/machineries/useMachineries";
import LoadingSpinner from "@/components/LoadingSpinner";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { Star, MapPinIcon } from "lucide-react";
import { useEffect } from "react";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";

export default function MachineryDetailPage() {
  const params = useParams();
  const slug = params.id as string;
  const id = slug.split("-").pop();

  const { data: { data: machinery } = {}, isLoading: machineryLoading } =
    useMachinery({ id: id as string });

  const { data: machineryListResponse, isLoading: machineryListLoading } =
    useMachineryList({
      limit: 4,
    });

  useEffect(() => {
    if (machinery) {
      console.log("machinery detail", machinery);
    }
  }, [machinery]);

  if (machineryLoading) return <LoadingSpinner />;
  if (!machinery) return <NoDataAvailable />;

  return (
    <div className="mx-0 py-6">
      <div className="relative">
        <ItemDetailImageOverview images={machinery.imageUrls} />
        <div className="relative -top-5 left-0 right-0 ">
          <BookingNameCard
            availabilityType={machinery.availabilityType}
            category={machinery.category}
            subCategory={machinery.subCategory}
            location={machinery.location}
            price={machinery.price as unknown as string}
            name={machinery.name}
          />
        </div>
      </div>
      <ItemDetailOverview
        address={machinery.location}
        city={machinery.location}
        price={machinery.price.toString()}
        title={machinery.name}
      />
      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <ItemDetailTabs item={machinery} />
        </div>
      </div>

      {/* Related Items Section */}
      <div className="px-4 md:px-6 pt-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Related Machinery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {!machineryListLoading &&
            machineryListResponse?.data
              ?.slice(0, 4)
              .map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
}

export function BookingNameCard({
  name,
  category,
  subCategory,
  location,
  availabilityType,
  price,
  rating,
  views,
}: {
  name: string;
  category: string;
  subCategory: string;
  location: string;
  availabilityType: string;
  price: string;
  rating?: string;
  views?: number;
}) {
  console.log("rating", rating);
  console.log("views", views);
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md w-full max-w-5xl mx-auto">
      <div className="flex flex-col gap-2 w-full md:w-2/3">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-orange-600">{name}</h2>
          <span className="text-white bg-blue-900 text-xs px-2 py-1 rounded-md">
            {availabilityType}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 items-center">
          <span className="flex items-center gap-1">
            <MapPinIcon className="w-4 h-4 mr-1" /> {location}
          </span>
          <span>
            {subCategory} / {category}
          </span>
        </div>

        <button className="mt-1 w-max bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2 px-4 rounded-md">
          Book Now
        </button>
      </div>

      <div className="flex flex-col items-end justify-between h-full gap-3 w-full md:w-1/3">
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-500">
            {[...Array(4)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
            <Star size={16} className="text-yellow-500" />
          </div>
          <p className="text-lg md:text-xl font-bold text-blue-900">
            {price}
            <span className="text-sm font-medium"> Birr/hour</span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-1">👁 1.5k views</span>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-xs font-medium px-2 py-1 rounded-md">
            Share
          </button>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-xs font-medium px-2 py-1 rounded-md">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
