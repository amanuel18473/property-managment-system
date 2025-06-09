"use client";

import ProtectedRoute from "@/components/guards/ProtectedRoute";
import { Suspense } from "react";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div>Loading route...</div>}>
      <ProtectedRoute>{children}</ProtectedRoute>
    </Suspense>
  );
}
