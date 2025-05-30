"use client";

import { usePathname } from "next/navigation";
import { FC, ReactNode, useState, useEffect } from "react";
import RouteGuard from "./RouteGuard";
import { PROTECTED_ROUTES, PUBLIC_ROUTES, RoutePath } from "@/config/routes";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const pathname = usePathname();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }

  const matchedRoute = (Object.keys(PROTECTED_ROUTES) as RoutePath[])
    .sort((a, b) => b.length - a.length)
    .find((route) => pathname?.startsWith(route));

  const routeConfig = matchedRoute ? PROTECTED_ROUTES[matchedRoute] : undefined;

  if (!routeConfig) {
    if (PUBLIC_ROUTES.includes(pathname as RoutePath)) {
      return <>{children}</>;
    }

    return (
      <RouteGuard
        requireAuth
        onUnauthorized={() => {
          console.log(`Unauthorized access attempt to: ${pathname}`);
        }}
      >
        {children}
      </RouteGuard>
    );
  }

  return (
    <RouteGuard
      {...routeConfig}
      onUnauthorized={() => {
        console.log(`Unauthorized access attempt to: ${pathname}`);
      }}
    >
      {children}
    </RouteGuard>
  );
};

export default ProtectedRoute;
