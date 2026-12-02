import Link from "next/link";
import { notFound } from "next/navigation";
import { letters } from "../../letters";

export function generateStaticParams() {
  return letters.map((letter) => ({ slug: letter.slug }));
}

export default async function LetterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const letter = letters.find((l) => l.slug === slug);
  if (!letter) notFound();

  return (
    <main className="bg-reiatsu min-h-screen px-6 py-12 sm:px-20">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/letters"
          className="f-display text-sm tracking-widest text-ink/60 transition hover:text-ink"
        >
          ← LETTERS
        </Link>

        <header className="mt-10">
          <p className="f-display inline-block rounded-full border-2 border-ink bg-pink px-5 py-1 text-lg tracking-[0.2em] shadow-[3px_3px_0_var(--ink)]">
            TO. {letter.to}
          </p>
          <h1 className="f-han mt-5 text-4xl leading-tight sm:text-6xl">
            {letter.title}
          </h1>
          <p className="mt-3 text-sm text-ink/60">{letter.date}</p>
          <div className="mt-6 h-2 w-24 rounded-full bg-sky" />
        </header>

        <div className="letter-paper mt-12">
          {letter.body.split("\n\n").map((paragraph, i) => (
            <p key={i} className="mb-8 whitespace-pre-wrap last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
