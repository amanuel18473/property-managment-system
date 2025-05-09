// middleware.js
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// ** ===routes that require auth ===
const protectedRoutes: Record<string, string[]> = {
  "/dashboard": ["user", "admin"],
  "/admin": ["admin"],
  "/profile": ["user", "admin"],
};

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const { token } = req.nextauth;

    // Checking for protected routes and required roles
    const requiredRoles =
      pathname in protectedRoutes ? protectedRoutes[pathname] : undefined;
    if (requiredRoles && !requiredRoles.includes(token?.role)) {
      return NextResponse.redirect(new URL("/unauthorized", req.url as string));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // Return true if the token exists
      authorized: ({ token }) => !!token,
    },
  }
);

// Add routes here that should be protected with authentication
export const config = {
  matcher: ["/admin/:path*", "/profile/:path*"],
};
