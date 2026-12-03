"use client";

import Image from "next/image";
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

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showBubble, setShowBubble] = useState(false);

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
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

        {/* 우르키오라 */}
        <div className="fixed bottom-0 right-0 z-20 flex flex-col items-end">
          {/* 말풍선 */}
          <div
            className={`mb-3 mr-4 max-w-[240px] origin-bottom-right transition-all duration-500 ease-out sm:max-w-[300px] ${
              showBubble
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-4 scale-75 opacity-0"
            }`}
          >
            <div className="relative rounded-2xl bg-white px-5 py-4 text-sm leading-7 text-neutral-800 shadow-xl sm:text-base">
              이 손바닥에 담긴 것이
              <br />
              500일인가......
              {/* 말풍선 꼬리 */}
              <div className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 bg-white" />
            </div>
          </div>

          {/* 캐릭터 (누르면 뒤집힘) */}
          <button
            onClick={() => setShowBubble(!showBubble)}
            aria-label="캐릭터 뒤집기"
            aria-expanded={showBubble}
            className="relative h-24 w-24 cursor-pointer sm:h-40 sm:w-40 [perspective:800px]"
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                showBubble ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* 앞면 */}
              <div className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                <Image
                  src="/dnfmzldhfk.png"
                  alt="캐릭터"
                  fill
                  sizes="(max-width: 640px) 96px, 160px"
                  className="object-contain"
                />
              </div>

              {/* 뒷면 */}
              <div className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Image
                  src="/14.jpg"
                  alt="캐릭터 뒷면"
                  fill
                  sizes="(max-width: 640px) 96px, 160px"
                  className="object-contain"
                />
              </div>
            </div>
          </button>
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