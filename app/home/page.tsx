
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const items = [
  { href: "/letters", img: "/12.jpg" },
  { href: "/guestbook", img: "/intro.png" },
  { href: "/", img: "/11.png" },
];

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = (href: string) => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      router.push(href);
    }, 1500);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-neutral-900">

      {/* 사진 3개 */}
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-14">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => handleClick(item.href)}
              className="group transition duration-500 hover:scale-105"
              disabled={loading}
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full shadow-md sm:h-32 sm:w-32">
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80px, 128px"
                  className="object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* 푸터 */}
      <footer className="py-10 text-center text-xs text-neutral-400">
        © 견우 S2 퇴근
      </footer>

      {/* 로딩 화면 */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-all duration-500 ${
          loading
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >
        <p className="text-sm tracking-[0.3em] text-neutral-500">
          로딩중......
        </p>

        <div className="mt-5 animate-pulse text-4xl text-pink-300">
          ♥
        </div>
      </div>

    </div>
  );
}
