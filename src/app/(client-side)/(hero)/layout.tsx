import HeroCarousel from "@/components/hero-carousel";
import React from "react";

export default function LandingPageLayout({
  header,
  children,
  hero,
  stats,
  whoAreWe,
  agents,
  ourServices,
  faqs,
  ourPartners,
}: {
  header: React.ReactNode;
  children: React.ReactNode;
  hero: React.ReactNode;
  stats: React.ReactNode;
  whoAreWe: React.ReactNode;
  agents: React.ReactNode;
  ourServices: React.ReactNode;
  ourPartners: React.ReactNode;
  faqs: React.ReactNode;
}) {
  return (
    <main className="bg-yellow-50 dark:bg-gray-900">
      {header}
      <HeroCarousel />
      <div className="flex flex-col gap-y-24 pb-24 pt-16">
        {/* Stats Counter Section */}
        {stats}

        {/* Who Are We Section */}
        {whoAreWe}
        {/* Why Choose Us Section */}
        {ourServices}

        {/* Meet Our Agents Section */}
        {agents}

        {/* Our Partners Section */}
        {ourPartners}

        {/* FAQ Section */}
        {faqs}
      </div>
    </main>
  );
}
