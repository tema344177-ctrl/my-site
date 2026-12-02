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
    <main className="min-h-screen bg-black p-8 text-white">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/letters"
          className="text-sm text-zinc-500 hover:text-orange-500"
        >
          ← 전령 목록
        </Link>
        <p className="mt-8 text-sm text-orange-500">To. {letter.to}</p>
        <h1 className="mt-2 text-3xl font-black">{letter.title}</h1>
        <p className="mt-1 text-sm text-zinc-500">{letter.date}</p>
        <div className="mt-10 space-y-6 leading-8 text-zinc-200">
          {letter.body.split("\n\n").map((paragraph, i) => (
            <p key={i} className="whitespace-pre-wrap">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}