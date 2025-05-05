"use client";

import { useParams } from "next/navigation";
import { ItemDetailOverview } from "@/components/details/item-detail-overview";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { ItemDetailTabs } from "@/components/details/item-detail-tabs";
import { ContactAgent } from "@/components/details/ContactAgents";
import RelatedList from "@/components/details/RelatedList";
import NoDataAvailable from "@/components/NoDataAvailable";
import { demoMachineryData } from "@/type/machinery.interface";
import { slugify } from "@/lib/slugify";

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
      <div className="w-full pt-4">
        <RelatedList items={demoMachineryData} />
      </div>
    </div>
  );
}
