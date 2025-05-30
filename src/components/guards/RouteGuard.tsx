"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, FC, useContext, useCallback } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import AuthContext from "@/context/auth-provider";

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  allowedRoles?: string[];
  redirectTo?: string;
  loadingComponent?: React.ReactNode;
  unauthorizedComponent?: React.ReactNode;
  onUnauthorized?: () => void;
  onAuthorized?: () => void;
  publicPaths?: string[];
  requireGuest?: boolean;
}

const RouteGuard: FC<RouteGuardProps> = ({
  children,
  requireAuth = true,
  requireAdmin = false,
  allowedRoles = [],
  redirectTo,
  loadingComponent,
  unauthorizedComponent,
  onUnauthorized,
  onAuthorized,
  publicPaths = [],
  requireGuest = false,
}) => {
  const { isAuthenticated, isAdmin, user, loading } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  const isPublicPath = useCallback(() => {
    return publicPaths.some((path) => pathname.startsWith(path));
  }, [pathname, publicPaths]);

  const checkAuthorization = useCallback(() => {
    setIsChecking(true);

    // Allow access to public paths without authentication
    if (isPublicPath()) {
      setAuthorized(true);
      setIsChecking(false);
      onAuthorized?.();
      return;
    }

    // Check if route requires guest access (not authenticated)
    if (requireGuest && isAuthenticated) {
      setAuthorized(false);
      toast.error("Access Denied", {
        description: "You are already logged in",
      });
      router.replace("/");
      onUnauthorized?.();
      setIsChecking(false);
      return;
    }

    // Check authentication requirement
    if (requireAuth && !isAuthenticated) {
      setAuthorized(false);
      const redirectPath =
        redirectTo || `/login?from=${encodeURIComponent(pathname)}`;
      toast.error("Authentication Required", {
        description: "Please login to access this page",
      });
      router.replace(redirectPath);
      onUnauthorized?.();
      setIsChecking(false);
      return;
    }

    // Check admin requirement
    if (requireAdmin && !isAdmin) {
      setAuthorized(false);
      toast.error("Access Denied", {
        description: "You don't have permission to access this page",
      });
      router.replace("/");
      onUnauthorized?.();
      setIsChecking(false);
      return;
    }

    // Check role-based access
    if (isAuthenticated && allowedRoles.length > 0) {
      const userRole = user?.role || "";
      if (!allowedRoles.includes(userRole)) {
        setAuthorized(false);
        toast.error("Access Denied", {
          description:
            "You don't have the required permission to access this page",
        });
        router.replace("/");
        onUnauthorized?.();
        setIsChecking(false);
        return;
      }
    }

    setAuthorized(true);
    onAuthorized?.();
    setIsChecking(false);
  }, [
    isAuthenticated,
    isAdmin,
    user,
    requireAuth,
    requireAdmin,
    allowedRoles,
    router,
    pathname,
    redirectTo,
    isPublicPath,
    onUnauthorized,
    onAuthorized,
    requireGuest,
  ]);

  useEffect(() => {
    if (loading) return;
    checkAuthorization();
  }, [loading, checkAuthorization]);

  // Handle route changes
  useEffect(() => {
    const handleRouteChange = () => {
      checkAuthorization();
    };

    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, [checkAuthorization]);

  if (loading || isChecking) {
    if (loadingComponent) {
      return <>{loadingComponent}</>;
    }

    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!authorized) {
    if (unauthorizedComponent) {
      return <>{unauthorizedComponent}</>;
    }

    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default RouteGuard;
