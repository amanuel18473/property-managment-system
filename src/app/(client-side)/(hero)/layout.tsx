import React from "react";
import HeroCarousel from "@/components/hero-carousel";

export default function LandingPageLayout({
  header,
  children,
  hero,
  stats,
  aboutUs,
  agents,
  ourServices,
  ourPartners,
  faqs,
  carousel,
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
  carousel: React.ReactNode;
  contact: React.ReactNode;
}) {
  return (
    <main className="bg-white scroll-smooth transition-all duration-700">
      {header}
      <HeroCarousel />
      <div className="flex flex-col gap-y-24 pb-24 pt-16 px-4 sm:px-6 lg:px-12">
        {/* Carousel Section */}
        {carousel}

        {/* Why Choose Us Section */}
        {ourServices}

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
