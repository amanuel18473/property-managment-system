import HeroFooter from "@/components/layout/hero-footer";
import React from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <HeroFooter />
    </div>
  );
}
