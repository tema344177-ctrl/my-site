"use server";

import { cookies } from "next/headers";
import { COOKIE_NAME, expectedToken } from "./auth";

export async function checkPassword(input: string) {
  const token = expectedToken();
  if (!token) {
    return { ok: false as const, error: "비밀번호가 설정되지 않았어요." };
  }
  if (input !== process.env.SITE_PASSWORD) {
    return { ok: false as const, error: "비밀번호가 달라요." };
  }

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return { ok: true as const };
}