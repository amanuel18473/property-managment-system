"use server";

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
    maxAge: 1 * 60 * 60,
    ...options,
  });
}

export async function getAuthCookie(name = "accessToken") {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value || null;
}

export async function removeAuthCookies(name = "accessToken") {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}
