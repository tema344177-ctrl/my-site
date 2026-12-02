
import Link from "next/link";

const menu = [
  { href: "/home", label: "홈" },
  { href: "/letters", label: "편지" },
  { href: "/guestbook", label: "방명록" },
];

const cards = [
  { href: "/letters", title: "편지", desc: "전하지 못한 마음을 읽어보세요" },
  { href: "/guestbook", title: "방명록", desc: "발자국을 남겨주세요" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* 공지 띠 */}
      <div className="bg-black py-2 text-center text-xs text-white">
        소울 소사이어티에 온 걸 환영해
      </div>

      {/* 네비게이션 바 */}
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/home" className="text-base font-semibold tracking-[0.25em]">
            SOUL SOCIETY
          </Link>
          <nav className="flex gap-8 text-sm">
            {menu.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="transition hover:text-neutral-500"
              >
                {m.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* 단색 배경 히어로 */}
      <section className="flex h-[70vh] w-full items-center justify-center bg-[#ecdde0] px-6 text-center">
        <div>
          <h1 className="font-serif text-6xl italic sm:text-8xl">Soul Society</h1>
          <p className="mt-4 text-sm text-neutral-600">
            소울 소사이어티에 온 걸 환영해
          </p>
          <Link
            href="/letters"
            className="mt-8 inline-block bg-black px-8 py-3 text-sm text-white transition hover:bg-white hover:text-black"
          >
            편지 보러가기
          </Link>
        </div>
      </section>

      {/* 카드 줄 */}
      <section className="mx-auto grid max-w-6xl gap-5 px-6 py-16 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex aspect-[4/3] flex-col justify-end bg-neutral-100 p-8 transition hover:bg-neutral-200"
          >
            <p className="text-2xl font-semibold">{c.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{c.desc}</p>
            <span className="mt-6 inline-block w-fit bg-black px-5 py-2 text-xs text-white">
              바로가기
            </span>
          </Link>
        ))}
      </section>

      {/* 푸터 */}
      <footer className="border-t border-neutral-200 py-10 text-center text-xs text-neutral-400">
        © Soul Society
      </footer>
    </div>
  );
}