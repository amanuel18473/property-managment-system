import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";
import { setAuthCookies } from "./lib/cookie-handler";

export type DecodedToken = {
  role?: string;
  id?: string;
  exp: number;
  iat?: number;
};

export enum tokenNames {
  ACCESS_TOKEN = "access_token",
  REFRESH_TOKEN = "refresh_token",
}

const PROTECTED_ROUTES = ["/admin", "/booking", "/profile"];
const AUTH_PAGES = ["/login", "/register", "/signup"];

function isProtected(pathname: string) {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

function isAuthPage(pathname: string) {
  return AUTH_PAGES.some((route) => pathname.startsWith(route));
}

function isTokenExpired(decoded: DecodedToken): boolean {
  return !decoded.exp || decoded.exp < Date.now() / 1000;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const accessToken = req.cookies.get(tokenNames.ACCESS_TOKEN)?.value;
  const refreshToken = req.cookies.get(tokenNames.REFRESH_TOKEN)?.value;

  // console.log("Refresh token in middleware", refreshToken);

  // console.log("Access token in middleware", accessToken);

  try {
    if (refreshToken) {
      await setAuthCookies(tokenNames.REFRESH_TOKEN, refreshToken);
    }
    if (accessToken) {
      const decoded = jwtDecode<DecodedToken>(accessToken);

      if (isTokenExpired(decoded)) {
        console.warn("Token expired.");
        const response = NextResponse.redirect(new URL("/login", req.url));

        response.cookies.delete(tokenNames.ACCESS_TOKEN);
        response.cookies.delete(tokenNames.REFRESH_TOKEN);
        return response;
      }
      await setAuthCookies(tokenNames.ACCESS_TOKEN, accessToken, {
        maxAge: decoded.exp,
      });

      if (pathname.startsWith("/admin") && decoded.role !== "admin") {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }

      if (isAuthPage(pathname)) {
        return NextResponse.redirect(new URL("/", req.url));
      }

      if (isProtected(pathname)) {
        const loginUrl = req.nextUrl.clone();
        loginUrl.pathname = "/login";
        loginUrl.searchParams.set("from", pathname);
        return NextResponse.redirect(loginUrl);
      }
    }
    return NextResponse.next();
  } catch (err) {
    console.error(err);
    const response = NextResponse.redirect(new URL("/login", req.url));
    // response.cookies.set(tokenNames.ACCESS_TOKEN, "", { maxAge: 0 });
    // response.cookies.set(tokenNames.REFRESH_TOKEN, "", { maxAge: 0 });
    return response;
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
