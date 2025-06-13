"use client";

import ProtectedRoute from "@/components/guards/ProtectedRoute";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <ProtectedRoute>{children}</ProtectedRoute>
  );
}
