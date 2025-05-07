import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Property Management System",
  description:
    "Learn about our mission, values, and commitment to excellence in property management.",
};

export default function AboutUsLayout({
  header,
  children,
  hero,
  stats,
  whoAreWe,
  agents,
  ourServices,
  ourPartners,
  faqs,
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
    <div className="font-serif">
      {header}
      <div className="pt-10">
        <div className="flex flex-col gap-y-24 pb-24 pt-16">
          {/* Hero Section */}
          {hero}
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
        {children}
      </div>
    </div>
  );
}
