import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { FeatureTab } from "@/components/details/tabs/FeatureTab";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { MapTab } from "./tabs/MapTab";
import { Property } from "@/types/property.type";

interface ItemDetailTabsProps {
  item: Property;
}

export const ItemDetailTabs = ({ item }: ItemDetailTabsProps) => (
  <Tabs defaultValue="about" className="w-full pt-4">
    <Card className="mt-4 p-5 md:p-8 bg-white shadow-lg rounded-xl transition-all">
      <TabsList className="flex flex-wrap justify-center gap-4 p-2 rounded-xl shadow-sm">
        {[
          { value: "about", label: "About" },
          { value: "feature", label: "Features" },
          { value: "gallery", label: "Gallery" },
          { value: "video", label: "Video" },
          { value: "maps", label: "Map" },
        ].map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="px-4 py-2 text-sm md:text-base rounded-lg data-[state=active]:bg-gray-200 data-[state=active]:text-black hover:bg-gray-200 transition"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="about">
        <div className="w-full aspect-[21/9]">
          <p className="text-gray-700 leading-relaxed p-6 text-lg md:text-xl lg:text-2xl bg-gray-50 rounded-xl shadow-md h-full flex items-center justify-center">
            {item.description}
          </p>
        </div>
      </TabsContent>

      <TabsContent value="feature" className="w-full aspect-[16/6]">
        <FeatureTab features={item.features || []} />
      </TabsContent>

      <TabsContent value="gallery" className="w-full aspect-[16/6]">
        <GalleryTab imageUrls={item.imageUrls || ["/placeholder.jpg"]} />
      </TabsContent>

      <TabsContent value="video">
        <VideoTab videoUrl={item.videoUrl || ""} />
      </TabsContent>

      <TabsContent value="maps">
        <MapTab mapUrl={item.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7752690011102!2d38.770632777524085!3d8.992815468034154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e6bbbc2be7%3A0x1a52d24a784b596f!2zU2VtYXkgVG93ZXIgfCDhiLDhiJvhi60g4Ymz4YuI4Yit!5e0!3m2!1sen!2set!4v1745831824974!5m2!1sen!2set"} />
      </TabsContent>
    </Card>
  </Tabs>
);
