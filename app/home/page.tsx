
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

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">

        {/* 사진 3개 */}
        <div className="flex w-full items-center justify-center gap-5 sm:gap-14">

          {items.map((item, index) => (
            <button
              key={item.img}
              onClick={() =>
                setSelected(selected === index ? null : index)
              }
              aria-expanded={selected === index}
              className={`flex shrink-0 items-center justify-center transition-all duration-700 ease-in-out ${
                selected === null
                  ? "scale-100 opacity-100"
                  : selected === index
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-75 opacity-0"
              }`}
              style={{
                width: selected === null
                  ? "auto"
                  : selected === index
                    ? "100%"
                    : "0px",
              }}
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full shadow-md transition-all duration-700 sm:h-32 sm:w-32">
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

        {/* 부드럽게 열리는 글 */}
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
                {selected !== null
                  ? items[selected].text
                  : ""}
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

      {/* 푸터 */}
      <footer className="py-10 text-center text-xs text-neutral-400">
        © 견우 S2 퇴근
      </footer>

    </div>
  );
}
