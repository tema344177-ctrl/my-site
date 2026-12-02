import Link from "next/link";
import Navbar from "../Navbar";

const menu = [
  { no: "01", href: "/letters", title: "전령", en: "LETTERS", color: "bg-pink" },
  { no: "02", href: "/guestbook", title: "영압 남기기", en: "GUESTBOOK", color: "bg-sky" },
];

export default function Home() {
  return (
    <main className="bg-reiatsu relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-12 sm:px-20">
      <span aria-hidden className="float absolute left-[8%] top-[10%] text-6xl">☁️</span>
      <span aria-hidden className="float-slow absolute right-[10%] top-[16%] text-5xl">⭐</span>
      <span aria-hidden className="float absolute bottom-[12%] right-[14%] text-6xl">💗</span>
      <span aria-hidden className="float-slow absolute bottom-[18%] left-[6%] text-5xl">🌷</span>

      <div className="relative z-10">
        <Navbar />

        <p className="f-display inline-block rounded-full border-2 border-ink bg-butter px-5 py-1 text-lg tracking-[0.3em] shadow-[3px_3px_0_var(--ink)]">
          BLEACH
        </p>
        <h1 className="f-display mt-5 text-[16vw] leading-[0.95] text-ink [text-shadow:4px_4px_0_var(--pink)] sm:text-[9rem]">
          SOUL
          <br />
          SOCIETY
        </h1>
        <p className="f-han mt-6 text-xl text-ink/70">
          소울 소사이어티에 온 걸 환영해 ✨
        </p>

        <nav className="mt-14 max-w-md space-y-4">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className={`group flex items-baseline gap-4 rounded-3xl border-2 border-ink ${m.color} px-6 py-4 shadow-[4px_4px_0_var(--ink)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]`}
            >
              <span className="f-display text-xl">{m.no}</span>
              <span className="f-han text-2xl">{m.title}</span>
              <span className="f-display ml-auto text-sm opacity-60">{m.en}</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
