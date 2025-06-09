import React from "react";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

function BookmarkLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default BookmarkLayout;
