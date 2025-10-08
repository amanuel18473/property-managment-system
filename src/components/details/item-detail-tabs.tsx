"use client";

import { Card } from "@/components/ui/card";
import { FeatureTab } from "@/components/details/tabs/FeatureTab";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { MapTab } from "@/components/details/tabs/MapTab";
import { Property } from "@/types/property.type";

interface ItemDetailTabsProps {
  item: Property;
}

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

  return (
    <div className="w-full pt-4 sm:pt-6">
      <Card className="p-3 w-full sm:p-6 md:p-8 bg-white rounded-xl space-y-8">
        {/* About Section */}
        <section className="space-y-4">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-800">
            About This Property
          </h2>
          {safeItem.description ? (
            <div
              className="prose prose-gray max-w-none text-xs sm:text-base md:text-xs"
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
        </section>

        {/* Features Section */}
        {hasFeatures && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-sm md:text-md font-semibold text-gray-800">
              This Property Features
            </h2>
            <FeatureTab features={safeFeatures} />
          </section>
        )}

        {/* Gallery Section */}
        {hasGallery && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
              This Property Gallery
            </h2>
            <GalleryTab imageUrls={safeImageUrls} />
          </section>
        )}

        {/* Video Section */}
        {hasVideo && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-800">
              This Property Video Tour
            </h2>
            <VideoTab videoUrl={safeVideoUrl} />
          </section>
        )}

        {/* Map Section */}
        {hasMap && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-800">
              This Property Location Map
            </h2>
            <div className="w-full aspect-[16/7] min-h-[200px] sm:min-h-[260px] md:min-h-[280px]">
              <MapTab mapUrl={safeMapUrl} />
            </div>
          </section>
        )}
      </Card>
    </div>
  );
};