"use client";

import { toast, Toaster } from "sonner";
import QueryProvider from "@/components/providers/QueryProvider";
import { MachineryFilterProvider } from "@/context/machinery-filter-provider";
import { Suspense, useEffect, useState } from "react";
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
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      getProfile();
    }

    const handleOnline = () => {
      setIsOnline(true);
      toast.success("You are back online!");
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error("You are currently offline. Please check your internet connection.");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Initial check
    setIsOnline(navigator.onLine);
    if (!navigator.onLine) {
      toast.error("You are currently offline. Please check your internet connection.");
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [isAuthenticated, user]);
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
