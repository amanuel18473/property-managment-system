import AboutUsHero from "@/components/section/about-us-hero";
import AboutUsStats from "@/components/section/about-us-stats";
import WhoAreWe from "@/components/section/who-are-we";
import OurServices from "@/components/section/our-services";
import Agents from "@/components/section/agents";
import OurPartners from "@/components/section/our-partners";
import Faqs from "@/components/section/faqs";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-y-24 pb-24 pt-16">
      {/* Hero Section */}
      <AboutUsHero />
      {/* Stats Counter Section */}
      <AboutUsStats />

      {/* Who Are We Section */}
      <WhoAreWe />
      {/* Why Choose Us Section */}
      <OurServices />

      {/* Meet Our Agents Section */}
      <Agents />

      {/* Our Partners Section */}
      <OurPartners />

      {/* FAQ Section */}
      <Faqs />
    </div>
  );
}
