import React, { Suspense } from "react";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

function BookmarkLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <ProtectedRoute>{children}</ProtectedRoute>;
    </Suspense>
  );
}

export default BookmarkLayout;
