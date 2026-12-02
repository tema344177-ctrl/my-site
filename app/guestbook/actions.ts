"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";

export async function addEntry(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim().slice(0, 20);
  const message = String(formData.get("message") ?? "").trim().slice(0, 300);
  if (!name || !message) return;

  const sql = neon(process.env.DATABASE_URL!);
  await sql`INSERT INTO guestbook (name, message) VALUES (${name}, ${message})`;
  revalidatePath("/guestbook");
}