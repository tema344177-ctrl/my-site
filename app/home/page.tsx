
"use client";

import Image from "next/image";
import { useState } from "react";

const items = [
  {
    img: "/12.jpg",
    text: "첫 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요."
  },
  {
    img: "/intro.png",
    text: "두 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요."
  },
  {
    img: "/11.png",
    text: "세 번째 사진을 클릭했을 때 보여줄 글을 여기에 적어주세요."
  },
];

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">

      {/* 중앙 사진 3개 */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">

        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          {items.map((item, index) => (
            <button
              key={item.img}
              onClick={() =>
                setSelected(selected === index ? null : index)
              }
              className="group flex flex-col items-center"
            >
              <div className="relative h-28 w-28 overflow-hidden rounded-full shadow-md transition duration-300 group-hover:scale-105 sm:h-36 sm:w-36">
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

        {/* 클릭하면 열리는 글 */}
        {selected !== null && (
          <div className="mt-12 w-full max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="rounded-2xl bg-neutral-50 px-8 py-10 text-center shadow-sm">

              <p className="text-sm leading-8 tracking-wide text-neutral-700">
                {items[selected].text}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-6 text-xs tracking-widest text-neutral-400 hover:text-neutral-700"
              >
                CLOSE
              </button>

            </div>
          </div>
        )}

      </main>

      {/* 푸터 */}
      <footer className="py-10 text-center text-xs text-neutral-400">
        © 견우 S2 퇴근
      </footer>

    </div>
  );
}
