import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { PropertyItemss } from "@/type/property"

export const PropertyTabs = ({ property }: { property: PropertyItemss }) => (
 
  <Tabs defaultValue="about">
    <TabsList className="mb-1 flex justify-center gap-x-8">
      {["about", "feature", "gallery", "video", "detail", "maps"].map((tab) => (
        <TabsTrigger key={tab} value={tab} className="capitalize">{tab}</TabsTrigger>
      ))}
    </TabsList>
    <Card className="p-[30px]">
      <TabsContent value="about">
        <p className="text-gray-600">{property.description}</p>
      </TabsContent>
      <TabsContent value="feature">
        <ul className="list-disc pl-6 text-gray-600">
          {property.features.map((feat, i) => (
            <li key={i}>{feat}</li>
          ))}
        </ul>
      </TabsContent>
      {/* Add other TabsContent for gallery, video, detail, maps */}
    </Card>
  </Tabs>
)
