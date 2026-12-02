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
    <ul className="mt-12 space-y-4">
      {entries.map((e) => (
        <li key={e.id} className="border border-zinc-800 p-5">
          <p className="text-sm text-orange-500">{e.name}</p>
          <p className="mt-2 whitespace-pre-wrap leading-7 text-zinc-200">
            {e.message}
          </p>
          <p className="mt-3 text-xs text-zinc-600">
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
    <main className="min-h-screen bg-black p-8 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-orange-500">
          ← SOUL SOCIETY
        </Link>
        <h1 className="mt-6 border-l-4 border-orange-500 pl-4 text-3xl font-black tracking-widest">
          영압 남기기
        </h1>

        <form action={addEntry} className="mt-10 space-y-3">
          <input
            name="name"
            placeholder="이름"
            maxLength={20}
            required
            className="w-full border border-zinc-800 bg-black p-3 outline-none focus:border-orange-500"
          />
          <textarea
            name="message"
            placeholder="남기고 싶은 말"
            maxLength={300}
            required
            rows={4}
            className="w-full border border-zinc-800 bg-black p-3 outline-none focus:border-orange-500"
          />
          <button
            type="submit"
            className="border border-orange-500 px-8 py-3 tracking-widest text-orange-500 transition hover:bg-orange-500 hover:text-black"
          >
            남기기
          </button>
        </form>

        <Suspense
          fallback={<p className="mt-12 text-zinc-600">불러오는 중...</p>}
        >
          <Entries />
        </Suspense>
      </div>
    </main>
  );
}