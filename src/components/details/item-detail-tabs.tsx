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
  // Ensure item and its properties are safely accessed
  const safeItem = item || {};
  const safeFeatures = Array.isArray(safeItem.features) ? safeItem.features : [];
  
  // Handle imageUrls properly based on their structure
  const safeImageUrls = Array.isArray(safeItem.imageUrls) 
    ? safeItem.imageUrls.map((img: any) => ({
        url: typeof img === 'string' ? img : img.url,
        publicId: typeof img === 'string' ? '' : img.publicId
      }))
    : [{ url: "/placeholder.jpg", publicId: "" }];
    
  const safeVideoUrl = safeItem.videoUrl || "";
  const safeMapUrl = safeItem.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7752690011102!2d38.770632777524085!3d8.992815468034154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e6bbbc2be7%3A0x1a52d24a784b596f!2zU2VtYXkgVG93ZXIgfCDhiLDhiJvhi60g4Ymz4YuI4Yit!5e0!3m2!1sen!2set!4v1745831824974!5m2!1sen!2set";

  return (
    <Tabs defaultValue="about" className="w-full pt-4 sm:pt-6">
      <Card className="p-3 sm:p-6 md:p-8 bg-white shadow-lg rounded-xl">
        {/* Mobile Tabs - Horizontal Scroll */}
        <div className="sm:hidden">
          <div className="overflow-x-auto -mx-3 px-3 pb-2">
            <TabsList className="flex flex-nowrap justify-start gap-2 min-w-max">
              {tabs.map(({ value, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="px-4 py-2 text-sm rounded-lg data-[state=active]:bg-primary-yellow data-[state=active]:text-white hover:bg-gray-100 transition whitespace-nowrap"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden sm:block">
          <TabsList className="flex flex-wrap justify-start gap-2">
            {tabs.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="px-4 py-2 text-sm md:text-base rounded-lg data-[state=active]:bg-primary-yellow data-[state=active]:text-white hover:bg-gray-100 transition"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="about" className="mt-4">
          <div className="rounded-xl p-0">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-semibold mb-2 sm:mb-4 text-gray-800">
              About This Property
            </h2>
            {safeItem.description ? (
              <div
                className="prose prose-gray max-w-none text-sm sm:text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: safeItem.description
                    .split("\n")
                    .map((p: string) => `<p class="mb-2 sm:mb-4">${p}</p>`)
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

        <TabsContent value="feature" className="mt-4">
          <FeatureTab features={safeFeatures} />
        </TabsContent>

        <TabsContent value="gallery" className="mt-4">
          <GalleryTab imageUrls={safeImageUrls} />
        </TabsContent>

        <TabsContent value="video" className="mt-4">
          <VideoTab videoUrl={safeVideoUrl} />
        </TabsContent>

        <TabsContent value="maps" className="mt-4">
          <MapTab mapUrl={safeMapUrl} />
        </TabsContent>
      </Card>
    </Tabs>
  );
};
