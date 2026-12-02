import Link from "next/link";
import { Suspense } from "react";
import { neon } from "@neondatabase/serverless";
import { connection } from "next/server";
import { addEntry } from "./actions";

type Entry = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

async function Entries() {
  await connection();
  const sql = neon(process.env.DATABASE_URL!);
  const entries = (await sql`
    SELECT id, name, message, created_at
    FROM guestbook
    ORDER BY created_at DESC
    LIMIT 100
  `) as Entry[];

  return (
    <ul className="mt-14 grid gap-6 sm:grid-cols-2">
      {entries.map((e) => (
        <li key={e.id} className="postit">
          <p className="f-han text-xl">{e.name}</p>
          <p className="mt-2 whitespace-pre-wrap leading-7">{e.message}</p>
          <p className="mt-3 text-xs text-ink/50">
            {new Date(e.created_at).toLocaleString("ko-KR", {
              timeZone: "Asia/Seoul",
            })}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function GuestbookPage() {
  return (
    <main className="bg-reiatsu min-h-screen px-6 py-12 sm:px-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="f-display text-sm tracking-widest text-ink/60 transition hover:text-ink"
        >
          ← SOUL SOCIETY
        </Link>

        <header className="mt-10">
          <p className="f-display inline-block rounded-full border-2 border-ink bg-butter px-4 py-1 text-sm tracking-[0.3em] shadow-[3px_3px_0_var(--ink)]">
            GUESTBOOK
          </p>
          <h1 className="f-han mt-4 text-5xl sm:text-7xl">영압 남기기 💌</h1>
          <div className="mt-4 h-2 w-24 rounded-full bg-lavender" />
        </header>

        <form action={addEntry} className="sticker mt-12 space-y-4">
          <input
            name="name"
            placeholder="이름"
            maxLength={20}
            required
            className="w-full"
          />
          <textarea
            name="message"
            placeholder="남기고 싶은 말"
            maxLength={300}
            required
            rows={4}
            className="w-full"
          />
          <button type="submit" className="cut f-han text-lg">
            남기기 ✏️
          </button>
        </form>

        <Suspense
          fallback={<p className="mt-14 text-ink/50">불러오는 중...</p>}
        >
          <Entries />
        </Suspense>
      </div>
    </main>
  );
}