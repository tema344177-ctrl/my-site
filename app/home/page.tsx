
import Image from "next/image";
import Link from "next/link";

const items = [
  { href: "/letters", img: "/intro.png" },
  { href: "/guestbook", img: "/intro.png" },
  { href: "/", img: "/intro.png" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      {/* 중앙 동그란 사진 3개 */}
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-4"
            >
              <div className="relative h-28 w-28 overflow-hidden rounded-full shadow-md transition duration-300 group-hover:scale-105 sm:h-36 sm:w-36">
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* 푸터 */}
      <footer className="border-t border-neutral-200 py-10 text-center text-xs text-neutral-400">
        © Soul Society
      </footer>
    </div>
  );
}
