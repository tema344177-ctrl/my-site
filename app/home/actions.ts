"use server";

import { neon } from "@neondatabase/serverless";
import { cookies } from "next/headers";
import { createHash } from "crypto";

const OWNER_COOKIE = "guest_owner";
const OWNER_NAME = "견우"; // 내 댓글에 표시될 이름
const GUEST_NAME = "바보"; // 다른 사람 댓글 이름

function ownerToken() {
  const pw = process.env.OWNER_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`${pw}:owner-salt`).digest("hex");
}

async function isOwner() {
  const token = ownerToken();
  if (!token) return false;
  const store = await cookies();
  return store.get(OWNER_COOKIE)?.value === token;
}

export async function ownerLogin(password: string) {
  const token = ownerToken();
  if (!token) {
    return { ok: false as const, error: "OWNER_PASSWORD가 설정되지 않았어요." };
  }
  if (password !== process.env.OWNER_PASSWORD) {
    return { ok: false as const, error: "아닌데?" };
  }
  const store = await cookies();
  store.set(OWNER_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return { ok: true as const };
}

export async function ownerLogout() {
  const store = await cookies();
  store.delete(OWNER_COOKIE);
  return { ok: true as const };
}

export async function getEntries() {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`
      SELECT id, name, message, created_at, is_owner
      FROM guestbook
      ORDER BY created_at DESC
      LIMIT 100
    `;
    return {
      ok: true as const,
      isOwner: await isOwner(),
      entries: rows.map((r) => ({
        id: Number(r.id),
        name: String(r.name),
        message: String(r.message),
        created_at: new Date(r.created_at).toISOString(),
        is_owner: Boolean(r.is_owner),
      })),
    };
  } catch (e) {
    return {
      ok: false as const,
      entries: [],
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

export async function addEntry(message: string) {
  const m = message.trim().slice(0, 300);
  if (!m) return { ok: false as const, error: "내용을 적어주세요." };

  try {
    const owner = await isOwner();
    const name = owner ? OWNER_NAME : GUEST_NAME;
    const sql = neon(process.env.DATABASE_URL!);
    await sql`INSERT INTO guestbook (name, message, is_owner) VALUES (${name}, ${m}, ${owner})`;
    return { ok: true as const };
  } catch (e) {
    return {
      ok: false as const,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}