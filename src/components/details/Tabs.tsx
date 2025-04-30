import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { PropertyItemss } from "@/type/property"
import { FeatureTab } from "@/components/details/tabs/FeatureTab"
import { GalleryTab } from "@/components/details/tabs/GalleryTab"
import { VideoTab } from "@/components/details/tabs/VideoTab"
import { MapTab } from "./tabs/MapTab"

export const PropertyTabs = ({ property }: { property: PropertyItemss }) => (

  <Tabs defaultValue="about">
    <TabsList className="mt-1 mb-1 flex justify-center gap-x-8">
      {["about", "feature", "gallery", "video", "maps"].map((tab) => (
        <TabsTrigger key={tab} value={tab} className="capitalize">{tab}</TabsTrigger>
      ))}
    </TabsList>
    <Card className="p-[30px]  bg-white">
      <TabsContent value="about">
        <p className="text-gray-600 bg-white">{property.description}</p>
      </TabsContent>
      <TabsContent value="feature">
        <FeatureTab />
      </TabsContent>
      <TabsContent value="gallery">
        <GalleryTab/>
      </TabsContent>
      <TabsContent value="video">
        <VideoTab/>
      </TabsContent>
      <TabsContent value="maps">
        <MapTab/>
      </TabsContent>
    </Card>
  </Tabs>
)
