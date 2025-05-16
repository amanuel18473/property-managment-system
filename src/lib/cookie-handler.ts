"use server";

import { tokenNames } from "@/middleware";
import { cookies } from "next/headers";

export async function setAuthCookies(
  name = "access_token",
  value: string,
  options: { [key: string]: boolean | number | string | Date | undefined } = {}
) {
  const cookieStore = await cookies();
  cookieStore.set(name, value, {
    path: "/",
    secure: true,
    sameSite: "strict",
    httpOnly: true,
    maxAge: 1 * 60 * 60,
    ...options,
  });
}
export async function getAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(tokenNames.ACCESS_TOKEN)?.value;
}

export async function getAuthCookie(name = "accessToken") {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value || null;
}

export async function removeAuthCookies(name = "accessToken") {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}
