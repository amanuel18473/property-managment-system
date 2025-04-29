import { Metadata } from "next";
import AboutUsHeader from "../../components/layout/about-us-header";
import HeroFooter from "@/components/layout/hero-footer";

export const metadata: Metadata = {
  title: "About Us | Property Management System",
  description:
    "Learn about our mission, values, and commitment to excellence in property management.",
};

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="font-serif">
      <AboutUsHeader />
      <div className="pt-10">{children}</div>
      <HeroFooter />
    </div>
  );
}
