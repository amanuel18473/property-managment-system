"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";

interface Props {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

const ProtectedRoute = ({ children, requireAdmin = false }: Props) => {
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const loading = useAuthStore((state) => state.isFetchingUserData);
  const isLoginLoading = useAuthStore((state) => state.isLoginLoading);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);
  const isAdmin = useAuthStore((state) => state.isAdmin);

  const [hasMounted, setHasMounted] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    // Prevent redirection during logout
    if (!hasMounted || loading || isLoginLoading || isLoggingOut) return;

    if (!isAuthenticated && !isLoggingOut) {
      setRedirecting(true);
      toast.error("Authentication Required", {
        description: "Please login to access this page",
      });
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
    }

    if (isAuthenticated && !isAdmin && requireAdmin) {
      setRedirecting(true);
      toast.error("Access Denied", {
        description:
          "You don't have the required permission to access this page",
      });
      router.replace("/");
    }
  }, [
    isAdmin,
    requireAdmin,
    hasMounted,
    isAuthenticated,
    loading,
    isLoginLoading,
    isLoggingOut,
    pathname,
    router,
  ]);

  if (!hasMounted || loading || redirecting || isLoggingOut || isLoginLoading) {
    let message = "Checking access...";
    if (isLoggingOut) message = "Logging out...";
    else if (isLoginLoading) message = "Logging in...";

    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <p className="text-sm text-gray-500">{message}</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
