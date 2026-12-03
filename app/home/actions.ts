"use server";

import { neon } from "@neondatabase/serverless";

export async function getEntries() {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql`
      SELECT id, name, message, created_at
      FROM guestbook
      ORDER BY created_at DESC
      LIMIT 100
    `;
    return {
      ok: true as const,
      entries: rows.map((r) => ({
        id: Number(r.id),
        name: String(r.name),
        message: String(r.message),
        created_at: new Date(r.created_at).toISOString(),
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

export async function addEntry(name: string, message: string) {
  const n = name.trim().slice(0, 20);
  const m = message.trim().slice(0, 300);
  if (!n || !m) return { ok: false as const, error: "이름과 내용을 적어주세요." };

  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`INSERT INTO guestbook (name, message) VALUES (${n}, ${m})`;
    return { ok: true as const };
  } catch (e) {
    return {
      ok: false as const,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}