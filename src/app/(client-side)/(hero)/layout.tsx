import HeroCarousel from "@/components/hero-carousel";
import React from "react";

export default function LandingPageLayout({
  header,
  children,
  hero,
  stats,
  aboutUs,
  agents,
  ourServices,
  faqs,
  ourPartners,
  contact,
}: {
  header: React.ReactNode;
  children: React.ReactNode;
  hero: React.ReactNode;
  stats: React.ReactNode;
  aboutUs: React.ReactNode;
  agents: React.ReactNode;
  ourServices: React.ReactNode;
  ourPartners: React.ReactNode;
  faqs: React.ReactNode;
  contact: React.ReactNode;
}) {
  return (
    <main className="bg-yellow-50 dark:bg-gray-900 scroll-smooth transition-all duration-700 ">
      {header}
      <HeroCarousel />
      <div className="flex flex-col gap-y-24 pb-24 pt-16">
        {/* Who We Are Section */}
        {aboutUs}

        {/* Why Choose Us Section */}
        {ourServices}

        {/* Meet Our Agents Section */}
        {agents}

        {/* Our Partners Section */}
        {ourPartners}

        {/* FAQ Section */}
        {faqs}

        {/* Contact Section */}
        {contact}
      </div>
    </main>
  );
}
