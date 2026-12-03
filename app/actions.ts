"use server";

import { cookies } from "next/headers";
import { COOKIE_NAME, expectedToken } from "./auth";

type CheckResult = { ok: true } | { ok: false; error: string };

export async function checkPassword(password: string): Promise<CheckResult> {
  const token = expectedToken();

  if (!token) {
    return { ok: false, error: "서버에 비밀번호가 설정되지 않았어요." };
  }
  if (password !== process.env.SITE_PASSWORD) {
    return { ok: false, error: "비밀번호가 틀렸어요." };
  }

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7일
  });

  return { ok: true };
}