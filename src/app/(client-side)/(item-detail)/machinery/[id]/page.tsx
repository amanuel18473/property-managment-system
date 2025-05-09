"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import RelatedList from "@/components/details/RelatedList";
import NoDataAvailable from "@/components/NoDataAvailable";
import { demoMachineryData } from "@/types/machinery.interface";
import { slugify } from "@/lib/slugify";
import ItemCard from "@/components/shared/item-card";

export default function MachineryDetailPage() {
  const params = useParams();
  const slug = params.id as string;
  // const id = slug.split("-").pop();

  const machinery = demoMachineryData.find((item) => {
    return `${slugify(item.title)}-${slugify(item.id)}` === slug;
  });

  if (!machinery) return <NoDataAvailable />;

  return (
    <div className="container mx-auto py-0 space-y-0  bg-gray-50">
      <ItemDetailImageOverview images={machinery.imagesUrl} />

      <ItemDetailOverview
        address={machinery.locatedAt}
        city={machinery.locatedAt}
        price={machinery.price + ""}
        views={100}
        title={machinery.title}
      />

      <div className="px-10 mx-auto flex gap-6">
        <div className="w-3/4">
          <ItemDetailTabs item={machinery} />
        </div>
        <div className="w-1/4 pt-4">
          <ContactAgent agent={machinery.agent} />
        </div>
      </div>
      <div className="w-full p-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Related Items
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {demoMachineryData.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
