
"use client";

import Image from "next/image";
import { useState } from "react";

const items = [
  {
    img: "/12.jpg",
    text: "첫 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    img: "/intro.png",
    text: "두 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    img: "/11.png",
    text: "세 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
];

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">

        {/* 사진 3개 */}
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          {items.map((item, index) => (
            <button
              key={item.img}
              onClick={() =>
                setSelected(selected === index ? null : index)
              }
              aria-expanded={selected === index}
              className="group flex flex-col items-center"
            >
              <div
                className={`relative h-28 w-28 overflow-hidden rounded-full shadow-md transition-all duration-500 ease-in-out group-hover:scale-105 sm:h-36 sm:w-36 ${
                  selected === index
                    ? "ring-2 ring-neutral-300 ring-offset-4"
                    : ""
                }`}
              >
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
            </button>
          ))}
        </div>

        {/* 부드럽게 펼쳐지는 글 */}
        <div
          className={`grid w-full max-w-xl transition-all duration-700 ease-in-out ${
            selected !== null
              ? "mt-12 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`rounded-2xl bg-neutral-50 px-6 py-10 text-center shadow-sm transition-transform duration-700 ease-in-out sm:px-10 ${
                selected !== null
                  ? "translate-y-0"
                  : "-translate-y-4"
              }`}
            >
              <p className="whitespace-pre-line text-sm leading-8 tracking-wide text-neutral-700">
                {selected !== null ? items[selected].text : ""}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-6 text-xs tracking-widest text-neutral-400 transition-colors hover:text-neutral-800"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>

      </main>

      <footer className="py-10 text-center text-xs text-neutral-400">
        © 견우 S2 퇴근
      </footer>
    </div>
  );
}
