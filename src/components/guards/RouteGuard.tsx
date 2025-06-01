"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, FC, useCallback, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useShallow } from "zustand/react/shallow";
import { toast } from "sonner";

interface RouteGuardProps {
  children: React.ReactNode;
}

const protectedRoutes = ["/profile", "/cart", "/booking"];

const adminOnlyRoutes = ["/admin"];

const guestOnlyRoutes = ["/login", "/register", "/reset-password"];

const RouteGuard: FC<RouteGuardProps> = ({ children }) => {
  const { isAuthenticated, isAdmin, loading, isLoginLoading } = useAuthStore(
    useShallow((state) => ({
      isAuthenticated: state.isAuthenticated,
      isAdmin: state.isAdmin,
      loading: state.isFetchingUserData,
      isLoginLoading: state.isLoginLoading,
    }))
  );

  console.log("route guard called");

  const [hasMounted, setHasMounted] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const fromPath = searchParams.get("from");

  const isProtectedRoute = useCallback(
    () => protectedRoutes.some((route) => pathname.startsWith(route)),
    [pathname]
  )();

  const isGuestOnlyRoute = useCallback(
    () => guestOnlyRoutes.some((route) => pathname.startsWith(route)),
    [pathname]
  )();

  const isAdminOnlyRoute = useCallback(
    () => adminOnlyRoutes.some((route) => pathname.startsWith(route)),
    [pathname]
  )();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted || loading || isLoginLoading) {
      return;
    }

    if (!isAuthenticated && (isProtectedRoute || isAdminOnlyRoute)) {
      setIsRedirecting(true);
      toast.error("Authentication Required", {
        description: "Please login to access this page",
      });
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
    } else if (!isLoginLoading && isAuthenticated && isGuestOnlyRoute) {
      setIsRedirecting(true);
      toast.error("Access Denied", {
        description: "You are already logged in",
      });
      router.replace(fromPath || "/");
    } else if (isAuthenticated && isAdminOnlyRoute && !isAdmin) {
      setIsRedirecting(true);
      toast.error("Access Denied", {
        description:
          "You don't have the required permission to access this page",
      });
      router.replace("/");
    } else {
      setIsRedirecting(false);
    }

    return () => {
      setIsRedirecting(false);
    };
  }, [
    hasMounted,
    loading,
    isAuthenticated,
    isAdmin,
    pathname,
    isLoginLoading,
    fromPath,
  ]);

  if (!hasMounted || loading || isRedirecting || isLoginLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm text-gray-500">
            {loading
              ? "Loading user data..."
              : isLoginLoading
              ? "Logging in..."
              : "Redirecting..."}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default RouteGuard;
