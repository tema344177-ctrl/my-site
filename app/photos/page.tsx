"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const items = [
  {
    img: "/12.png",
    text: "첫 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    img: "/13.jpg",
    text: "두 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    img: "/11.png",
    text: "세 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
];

export default function Photos() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
      {/* 돌아가기 */}
      <div className="px-4 pt-6">
        <Link
          href="/home"
          className="inline-block rounded-full bg-white/80 px-4 py-2 text-sm shadow transition hover:bg-white"
        >
          ← 돌아가기
        </Link>
      </div>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        {/* 사진 3개 */}
        <div className="grid w-full max-w-[420px] grid-cols-3 items-center justify-items-center gap-2 sm:gap-6">
          {items.map((item, index) => (
            <div
              key={item.img}
              className={`flex w-full justify-center transition-all duration-700 ease-in-out ${
                selected === null || selected === index
                  ? "opacity-100 scale-100"
                  : "pointer-events-none opacity-0 scale-75"
              }`}
            >
              <button
                onClick={() =>
                  setSelected(selected === index ? null : index)
                }
                aria-expanded={selected === index}
                className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full shadow-md transition-all duration-700 sm:h-32 sm:w-32"
              >
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80px, 128px"
                  className="object-cover"
                />
              </button>
            </div>
          ))}
        </div>

        {/* 사진 클릭 시 나타나는 글 */}
        <div
          className={`grid w-full max-w-xl transition-all duration-700 ease-in-out ${
            selected !== null
              ? "mt-10 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="rounded-2xl bg-neutral-50 px-6 py-10 text-center shadow-sm sm:px-10">
              <p className="whitespace-pre-line text-sm leading-8 tracking-wide text-neutral-700">
                {selected !== null ? items[selected].text : ""}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="py-10 text-center text-xs text-white">
        © 견우 S2 퇴근
      </footer>
    </div>
  );
}