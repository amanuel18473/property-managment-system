import ProtectedRoute from "@/components/guards/ProtectedRoute";
import React, { Suspense } from "react";

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <ProtectedRoute>{children}</ProtectedRoute>;
    </Suspense>
  );
}
