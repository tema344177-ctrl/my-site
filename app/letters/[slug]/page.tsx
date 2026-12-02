import Link from "next/link";
import { letters } from "../letters";
import Navbar from "../Navbar";

const colors = ["bg-pink", "bg-sky", "bg-butter", "bg-mint", "bg-lavender"];

export default function LettersPage() {
  return (
    <main className="bg-reiatsu min-h-screen px-6 py-12 sm:px-20">
      <div className="mx-auto max-w-2xl">
        <Navbar />

        <header className="mt-10">
          <p className="f-display inline-block rounded-full border-2 border-ink bg-butter px-4 py-1 text-sm tracking-[0.3em] shadow-[3px_3px_0_var(--ink)]">
            LETTERS
          </p>
          <h1 className="f-han mt-4 text-5xl sm:text-7xl">전령 💌</h1>
          <div className="mt-4 h-2 w-24 rounded-full bg-lavender" />
        </header>

        <ul className="mt-12 space-y-4">
          {letters.map((letter, i) => (
            <li key={letter.slug}>
              <Link
                href={`/letters/${letter.slug}`}
                className={`block rounded-3xl border-2 border-ink ${colors[i % colors.length]} px-6 py-5 shadow-[4px_4px_0_var(--ink)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]`}
              >
                <p className="f-display text-sm tracking-widest opacity-60">
                  TO. {letter.to}
                </p>
                <p className="f-han mt-1 text-2xl">{letter.title}</p>
                <p className="mt-1 text-sm opacity-60">{letter.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}