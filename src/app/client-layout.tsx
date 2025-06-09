"use client";

import { Toaster } from "sonner";
import QueryProvider from "@/components/providers/QueryProvider";
import { MachineryFilterProvider } from "@/context/machinery-filter-provider";
import { Suspense, useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useShallow } from "zustand/react/shallow";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const getProfile = useAuthStore(useShallow((state) => state.fetchUserData));
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      getProfile();
    }
  }, []);
  return (
    <Suspense fallback={null}>
      <Toaster position="top-center" richColors />
      <div className="font-poppins">
        <QueryProvider>
          <MachineryFilterProvider>{children}</MachineryFilterProvider>
        </QueryProvider>
      </div>
    </Suspense>
  );
}
