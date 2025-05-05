import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { FeatureTab } from "@/components/details/tabs/FeatureTab";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { MapTab } from "./tabs/MapTab";

export const ItemDetailTabs = ({ item }) => (
  <Tabs defaultValue="about" className="w-full pt-5">
    <TabsList className="flex flex-wrap justify-center gap-4 p-2  bg-gray-50 rounded-xl shadow-sm">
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

    <Card className="mt-4 p-5 md:p-8 bg-white shadow-lg rounded-xl transition-all">
      <TabsContent value="about">
        <p className="text-gray-700 leading-relaxed">{item.description}</p>
      </TabsContent>

      <TabsContent value="feature">
        <FeatureTab />
      </TabsContent>

      <TabsContent value="gallery">
        <GalleryTab />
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
