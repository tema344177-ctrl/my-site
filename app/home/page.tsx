import Image from "next/image";
import Link from "next/link";

const items = [
  { href: "/letters", label: "편지", img: "/intro.png" },
  { href: "/guestbook", label: "방명록", img: "/intro.png" },
  { href: "/", label: "처음으로", img: "/intro.png" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      {/* 중앙 동그란 사진 3개 */}
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex flex-col items-center gap-4"
            >
              <div className="relative h-40 w-40 overflow-hidden rounded-full shadow-md transition duration-300 group-hover:scale-105 sm:h-52 sm:w-52">
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>
              <span className="text-sm tracking-widest">{item.label}</span>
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