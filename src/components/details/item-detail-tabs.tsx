import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { FeatureTab } from "@/components/details/tabs/FeatureTab";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { MapTab } from "./tabs/MapTab";

export const ItemDetailTabs = ({ item }) => (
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

      {/* <TabsContent value="feature" className="w-full aspect-[16/6]">
        <FeatureTab features={item.additionalFeatures || item.features || []} />
      </TabsContent> */}

      <TabsContent value="gallery"  className="w-full aspect-[16/6]">
        <GalleryTab images={item.images && item.images.length > 0 ? item.images : ["/placeholder.jpg"]} />
      </TabsContent>

      <TabsContent value="video">
        <VideoTab />
      </TabsContent>

      <TabsContent value="maps">
        <MapTab />
      </TabsContent>
    </Card>
  </Tabs>
);
