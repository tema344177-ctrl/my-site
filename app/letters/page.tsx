import Link from "next/link";
import { letters } from "../letters";

export default function LettersPage() {
  return (
    <main className="min-h-screen bg-black p-8 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-orange-500">
          ← SOUL SOCIETY
        </Link>
        <h1 className="mt-6 border-l-4 border-orange-500 pl-4 text-3xl font-black tracking-widest">
          전령 傳令
        </h1>
        <ul className="mt-10 space-y-4">
          {letters.map((letter) => (
            <li key={letter.slug}>
              <Link
                href={`/letters/${letter.slug}`}
                className="block border border-zinc-800 p-5 transition hover:border-orange-500"
              >
                <p className="text-xs text-zinc-500">
                  {letter.date} · To. {letter.to}
                </p>
                <p className="mt-1 text-xl font-bold">{letter.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}