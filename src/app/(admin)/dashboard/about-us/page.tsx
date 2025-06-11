"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { WhoAreWeForm } from "@/components/admin/about-us/who-are-we-form";
import { StatsForm } from "@/components/admin/about-us/stats-form";
import { ServicesForm } from "@/components/admin/about-us/services-form";
import { PartnersForm } from "@/components/admin/about-us/partners-form";
import { HeroForm } from "@/components/admin/about-us/hero-form";
import { HeaderForm } from "@/components/admin/about-us/header-form";
import { FaqsForm } from "@/components/admin/about-us/faqs-form";
import { AgentsForm } from "@/components/admin/about-us/agents-form";

export default function AboutUsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">About Us Content Management</h1>
        <p className="text-muted-foreground">
          Manage the content displayed on the About Us page.
        </p>
      </div>

      <Tabs defaultValue="who-are-we" className="space-y-4">
        <TabsList>
          <TabsTrigger value="who-are-we">Who Are We</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="partners">Partners</TabsTrigger>
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="header">Header</TabsTrigger>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
        </TabsList>

        <TabsContent value="who-are-we">
          <Card className="p-6">
            <WhoAreWeForm />
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <Card className="p-6">
            <StatsForm />
          </Card>
        </TabsContent>

        <TabsContent value="services">
          <Card className="p-6">
            <ServicesForm />
          </Card>
        </TabsContent>

        <TabsContent value="partners">
          <Card className="p-6">
            <PartnersForm />
          </Card>
        </TabsContent>

        <TabsContent value="hero">
          <Card className="p-6">
            <HeroForm />
          </Card>
        </TabsContent>

        <TabsContent value="header">
          <Card className="p-6">
            <HeaderForm />
          </Card>
        </TabsContent>

        <TabsContent value="faqs">
          <Card className="p-6">
            <FaqsForm />
          </Card>
        </TabsContent>

        <TabsContent value="agents">
          <Card className="p-6">
            <AgentsForm />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
