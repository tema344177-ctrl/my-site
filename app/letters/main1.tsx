import Link from "next/link";

const menu = [
  { no: "01", href: "/letters", title: "전령", en: "LETTERS" },
  { no: "02", href: "/guestbook", title: "영압 남기기", en: "GUESTBOOK" },
];

export default function Home() {
  return (
    <main className="bg-reiatsu relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-20 sm:px-20">
      <p
        aria-hidden
        className="f-display pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none text-[30vw] leading-none text-white/[0.04]"
      >
        BLEACH
      </p>
      <div
        aria-hidden
        className="absolute right-[14%] top-0 hidden h-full w-3 skew-x-[-18deg] bg-orange-500 sm:block"
      />

      <div className="relative z-10">
        <p className="f-display text-xl tracking-[0.5em] text-orange-500">
          BLEACH
        </p>
        <h1 className="f-display mt-2 text-[20vw] leading-[0.82] sm:text-[11rem]">
          SOUL
          <br />
          SOCIETY
        </h1>
        <p className="f-han mt-6 text-lg text-zinc-400">
          소울 소사이어티에 온 걸 환영해
        </p>

        <nav className="mt-14 max-w-md">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group flex items-baseline gap-4 border-b border-zinc-800 py-5 transition-all hover:border-orange-500 hover:pl-4"
            >
              <span className="f-display text-2xl text-orange-500">{m.no}</span>
              <span className="f-han text-2xl transition group-hover:text-orange-500">
                {m.title}
              </span>
              <span className="f-display ml-auto text-sm text-zinc-600">
                {m.en}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}