"use server";

import { neon } from "@neondatabase/serverless";

export async function getEntries() {
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`
    SELECT id, name, message, created_at
    FROM guestbook
    ORDER BY created_at DESC
    LIMIT 100
  `;
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    message: String(r.message),
    created_at: new Date(r.created_at).toISOString(),
  }));
}

export async function addEntry(name: string, message: string) {
  const n = name.trim().slice(0, 20);
  const m = message.trim().slice(0, 300);
  if (!n || !m) return;

  const sql = neon(process.env.DATABASE_URL!);
  await sql`INSERT INTO guestbook (name, message) VALUES (${n}, ${m})`;
}