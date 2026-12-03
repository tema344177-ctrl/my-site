"use client";

import Image from "next/image";
import { useState } from "react";

const BOARD_TEXT = "첫 번째 탭을 클릭했을 때 보여줄 글을 여기에 적어주세요.";
const LEFT_TEXT = "내가 기갈죠다";
const LEFT_IMAGE = "/16.png";

export default function Home() {
  const [rightOpen, setRightOpen] = useState(false); // 오른쪽 캐릭터: 말풍선만
  const [leftOpen, setLeftOpen] = useState(false); // 왼쪽 사진: 말풍선 + 게시판

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
      <main className="flex flex-1 flex-col items-center px-4 pb-72 pt-10">
        {/* 게시판 (왼쪽 사진을 눌렀을 때만 열림) */}
        <div
          className={`w-full max-w-xl transition-all duration-500 ease-out ${
            leftOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 sm:p-8">
            <p className="whitespace-pre-line text-center text-sm leading-8 tracking-wide text-neutral-700">
              {BOARD_TEXT}
            </p>
          </div>
        </div>

        {/* 오른쪽 캐릭터 + 말풍선 (말풍선만) */}
        <div className="fixed bottom-0 right-0 z-20 flex flex-col items-end">
          <div
            className={`mb-3 mr-4 max-w-[240px] origin-bottom-right transition-all duration-500 ease-out sm:max-w-[300px] ${
              rightOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-4 scale-75 opacity-0"
            }`}
          >
            <div className="relative rounded-2xl bg-white px-5 py-4 text-sm leading-7 text-neutral-800 shadow-xl sm:text-base">
              이 손바닥에 담긴 것이
              <br />
              500일인가......
              <div className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 bg-white" />
            </div>
          </div>

          <button
            onClick={() => setRightOpen(!rightOpen)}
            aria-label="오른쪽 캐릭터"
            aria-expanded={rightOpen}
            className="cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <Image
              src="/dnfmzldhfk.png"
              alt="캐릭터"
              width={180}
              height={180}
              className="h-auto w-24 object-contain sm:w-40"
            />
          </button>
        </div>

        {/* 왼쪽 사진 + 말풍선 (게시판도 같이 열림) */}
        <div className="fixed bottom-0 left-0 z-20 flex flex-col items-start">
          <div
            className={`mb-3 ml-4 max-w-[240px] origin-bottom-left transition-all duration-500 ease-out sm:max-w-[300px] ${
              leftOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-4 scale-75 opacity-0"
            }`}
          >
            <div className="relative rounded-2xl bg-white px-5 py-4 text-sm leading-7 text-neutral-800 shadow-xl sm:text-base">
              {LEFT_TEXT}
              <div className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 bg-white" />
            </div>
          </div>

          <button
            onClick={() => setLeftOpen(!leftOpen)}
            aria-label="왼쪽 사진"
            aria-expanded={leftOpen}
            className="cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <Image
              src={LEFT_IMAGE}
              alt="왼쪽 사진"
              width={180}
              height={180}
              className="h-auto w-24 object-contain sm:w-40"
            />
          </button>
        </div>
      </main>
    </div>
  );
}