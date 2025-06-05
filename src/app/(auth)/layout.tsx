import RouteGuard from "@/components/guards/route-guard";
import React from "react";

export default function AuthPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard requireAuth={false} requireAdmin={false} requirePublic={true}>
      {children}
    </RouteGuard>
  );
}
