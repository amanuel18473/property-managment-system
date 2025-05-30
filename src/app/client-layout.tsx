"use client";

import { Toaster } from "sonner";
import QueryProvider from "@/components/providers/QueryProvider";
import { MachineryFilterProvider } from "@/context/machinery-filter-provider";
import { AuthProvider } from "@/context/auth-provider";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="font-poppins">
        <QueryProvider>
          <AuthProvider>
            <MachineryFilterProvider>{children}</MachineryFilterProvider>
          </AuthProvider>
        </QueryProvider>
      </div>
    </>
  );
}
