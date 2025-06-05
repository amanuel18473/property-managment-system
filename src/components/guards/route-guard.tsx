"use client";

import { useAuthStore } from "@/stores/authStore";
import { Loader2 } from "lucide-react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useShallow } from "zustand/react/shallow";

export default function RouteGuard({
  children,
  requireAuth = false,
  requireAdmin = false,
  requirePublic = false,
  loadingComponent,
}: {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  requirePublic?: boolean;
  loadingComponent?: React.ReactNode;
}) {
  const { isAuthenticated, isAdmin, loading } = useAuthStore(
    useShallow((state) => ({
      isAuthenticated: state.isAuthenticated,
      isAdmin: state.isAdmin,
      loading: state.isFetchingUserData,
    }))
  );

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const fromPath = searchParams.get("from");

  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated && requireAuth) {
      toast.error("Authentication Required", {
        description: "Please login to access this page",
      });
      router.replace(`/login?from=${pathname}`);
      return;
    }

    if (requirePublic && isAuthenticated) {
      toast.error("Access Denied", {
        description: "You are already logged in",
      });
      router.replace(fromPath || "/");
      return;
    }

    if (requireAdmin && (!isAuthenticated || !isAdmin)) {
      toast.error("Access Denied", {
        description:
          "You don't have the required permission to access this page",
      });
      router.replace("/");
      return;
    }

    setAuthorized(true);
  }, [isAuthenticated, isAdmin, pathname, fromPath]);

  if (loading || !authorized) {
    return (
      loadingComponent || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            <p className="text-sm text-gray-500">
              {loading ? "Loading..." : "Redirecting..."}
            </p>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}
