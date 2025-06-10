"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { FeatureTab } from "@/components/details/tabs/FeatureTab";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { MapTab } from "@/components/details/tabs/MapTab";
import { Property } from "@/types/property.type";

interface ItemDetailTabsProps {
  item: Property;
}

const tabs = [
  { value: "about", label: "About" },
  { value: "feature", label: "Features" },
  { value: "gallery", label: "Gallery" },
  { value: "video", label: "Video" },
  { value: "maps", label: "Map" },
];

export const ItemDetailTabs = ({ item }: ItemDetailTabsProps) => {
  return (
    <Tabs defaultValue="about" className="w-full pt-4 sm:pt-6">
      <Card className="p-3 sm:p-6 md:p-8 bg-white shadow-lg rounded-xl">
        <div className="overflow-x-auto pb-2">
          <TabsList className="flex flex-nowrap justify-start gap-2 min-w-max">
            {tabs.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base rounded-lg data-[state=active]:bg-gray-200 data-[state=active]:text-black hover:bg-gray-200 transition whitespace-nowrap"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="about">
          <div className="rounded-xl p-0 sm:p-0">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold mb-2 sm:mb-0 text-gray-800">
              About This Property
            </h2>
            {item.description ? (
              <div
                className="prose prose-gray max-w-none text-sm sm:text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: item.description
                    .split("\n")
                    .map((p) => `<p class="mb-2 sm:mb-4">${p}</p>`)
                    .join(""),
                }}
              />
            ) : (
              <p className="text-gray-500 italic">
                No description available for this property.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="feature">
          <FeatureTab features={item.features || []} />
        </TabsContent>

        <TabsContent value="gallery">
          <GalleryTab imageUrls={item.imageUrls || ["/placeholder.jpg"]} />
        </TabsContent>

        <TabsContent value="video">
          <VideoTab videoUrl={item.videoUrl || ""} />
        </TabsContent>

        <TabsContent value="maps">
          <MapTab
            mapUrl={
              item.mapUrl ||
              "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7752690011102!2d38.770632777524085!3d8.992815468034154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e6bbbc2be7%3A0x1a52d24a784b596f!2zU2VtYXkgVG93ZXIgfCDhiLDhiJvhi60g4Ymz4YuI4Yit!5e0!3m2!1sen!2set!4v1745831824974!5m2!1sen!2set"
            }
          />
        </TabsContent>
      </Card>
    </Tabs>
  );
};
