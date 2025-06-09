import GuestOnlyRoute from "@/components/guards/GuestOnlyRoute";
import React, { Suspense } from "react";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GuestOnlyRoute>{children}</GuestOnlyRoute>;
    </>
  );
}

export default function AuthLayoutWithSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <AuthLayout>{children}</AuthLayout>
      </Suspense>
    </>
  );
}
