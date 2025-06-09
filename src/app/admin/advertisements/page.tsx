"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PropertyAdvertisements } from "./property-advertisements";
import { MachineryAdvertisements } from "./machinery-advertisements";
import { Suspense } from "react";

export default function AdvertisementsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="container mx-auto py-6">
        <h1 className="text-3xl font-bold mb-6">Advertisement Management</h1>
        
        <Tabs defaultValue="property" className="space-y-4 ">
          <TabsList>
            <TabsTrigger value="property" >Property Advertisements</TabsTrigger>
            <TabsTrigger value="machinery">Machinery Advertisements</TabsTrigger>
          </TabsList>
          
          <TabsContent value="property" className="space-x-34">
            <Card>
              <CardHeader>
                <CardTitle>Property Advertisements</CardTitle>
              </CardHeader>
              <CardContent>
                <PropertyAdvertisements />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="machinery">
            <Card>
              <CardHeader>
                <CardTitle>Machinery Advertisements</CardTitle>
              </CardHeader>
              <CardContent>
                <MachineryAdvertisements />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Suspense>
  );
} 