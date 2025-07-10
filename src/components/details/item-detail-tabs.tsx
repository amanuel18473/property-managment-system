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
  const safeMapUrl = safeItem.mapUrl || "";

  // Validation helpers
  const hasFeatures = Array.isArray(safeFeatures) && safeFeatures.length > 0;
  const hasGallery = Array.isArray(safeImageUrls) && safeImageUrls.length > 0 && safeImageUrls.some(img => img.url && !img.url.includes('placeholder'));
  const hasVideo = typeof safeVideoUrl === 'string' && safeVideoUrl.trim() !== '';
  // Map validation: must be a valid Google Maps embed URL
  const isValidEmbedUrl = (url: string): boolean => {
    if (!url) return false;
    try {
      const parsedUrl = new URL(url);
      return (
        parsedUrl.hostname.includes("google.com") &&
        parsedUrl.pathname.includes("/maps/embed")
      );
    } catch {
      return false;
    }
  };
  const hasMap = isValidEmbedUrl(safeMapUrl);

  // Dynamically build tabs
  const dynamicTabs = [
    { value: "about", label: "About", show: true },
    { value: "feature", label: "Features", show: hasFeatures },
    { value: "gallery", label: "Gallery", show: hasGallery },
    { value: "video", label: "Video", show: hasVideo },
    { value: "maps", label: "Map", show: hasMap },
  ].filter(tab => tab.show);

  return (
    <Tabs defaultValue="about" className="w-full pt-4 sm:pt-6">
      <Card className="p-3 sm:p-6 md:p-8 bg-white rounded-xl">
        {/* Mobile Tabs - Horizontal Scroll */}
        <div className="sm:hidden">
          <div className="overflow-x-auto -mx-3 px-3 pb-2">
            <TabsList className="flex flex-nowrap justify-start gap-2 min-w-max">
              {dynamicTabs.map(({ value, label }) => (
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
            {dynamicTabs.map(({ value, label }) => (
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

        {/* About Tab */}
        {dynamicTabs.some(tab => tab.value === "about") && (
          <TabsContent value="about" className="mt-0 ">
            <div className="w-full aspect-[16/7] min-h-[200px] sm:min-h-[260px] md:min-h-[280px] overflow-auto rounded-xl p-0">
              <h2 className="sm:block text-base sm:text-lg md:text-2xl font-semibold mb-1 sm:mb-1 text-gray-800">
                About This Property
              </h2>
              {safeItem.description ? (
                <div
                  className="prose prose-gray max-w-none text-sm sm:text-base md:text-lg"
                  dangerouslySetInnerHTML={{
                    __html: safeItem.description
                      .split("\n")
                      .map((p: string) => `<p class=\"mb-2 sm:mb-4\">${p}</p>`)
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
        )}

        {/* Features Tab */}
        {dynamicTabs.some(tab => tab.value === "feature") && (
          <TabsContent value="feature" className="mt-0 mt-0">
            <div className="w-full aspect-[16/7] min-h-[200px] sm:min-h-[260px] md:min-h-[280px] overflow-auto">
              <h2 className="hidden sm:block text-base sm:text-lg md:text-2xl font-semibold mb-4 sm:mb-4 text-gray-800">
                This Property Features
              </h2>
              <FeatureTab features={safeFeatures} />
            </div>
          </TabsContent>
        )}

        {/* Gallery Tab */}
        {dynamicTabs.some(tab => tab.value === "gallery") && (
          <TabsContent value="gallery" className="mt-0">
            {/* <div className="w-full aspect-[19/7] min-h-[180px] max-h-[70vh] sm:min-h-[220px] sm:max-h-none md:min-h-[280px] overflow-auto"> */}
              <h2 className="hidden sm:block text-base sm:text-lg md:text-2xl font-semibold mb-2 sm:mb-4 text-gray-800">
                This Property Gallery
              </h2>
              <GalleryTab imageUrls={safeImageUrls} />
            {/* </div> */}
          </TabsContent>
        )}

        {/* Video Tab */}
        {dynamicTabs.some(tab => tab.value === "video") && (
          <TabsContent value="video" className="mt-0">
            {/* <div className="w-full aspect-[16/7] min-h-[180px] max-h-[70vh] sm:min-h-[220px] sm:max-h-none md:min-h-[280px] overflow-auto"> */}
              <h2 className="hidden sm:block text-base sm:text-lg md:text-2xl font-semibold mb-2 sm:mb-4 text-gray-800">
                This Property Video Tour
              </h2>
              <VideoTab videoUrl={safeVideoUrl} />
            {/* </div> */}
          </TabsContent>
        )}

        {/* Map Tab */}
        {dynamicTabs.some(tab => tab.value === "maps") && (
          <TabsContent value="maps" className="mt-4">
            <div className="w-full aspect-[16/7] min-h-[200px] sm:min-h-[260px] md:min-h-[280px]">
              <h2 className="hidden sm:block text-base sm:text-lg md:text-2xl font-semibold mb-2 sm:mb-4 text-gray-800">
               This Property Location Map
              </h2>
              <MapTab mapUrl={safeMapUrl} />
            </div>
          </TabsContent>
        )}
      </Card>
    </Tabs>
  );
};
