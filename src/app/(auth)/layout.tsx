import RouteGuard from "@/components/guards/RouteGuard";
import React from "react";

export default function AuthPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RouteGuard>{children}</RouteGuard>;
}
