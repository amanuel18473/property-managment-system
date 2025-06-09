import GuestOnlyRoute from "@/components/guards/GuestOnlyRoute";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GuestOnlyRoute>{children}</GuestOnlyRoute>;
    </>
  );
}
