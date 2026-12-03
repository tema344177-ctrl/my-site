"use client";

import Image from "next/image";
import { useState } from "react";
import { addEntry, getEntries } from "./actions";

type Entry = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

type WindowName = "board" | "guest" | null;

const BOARD_TEXT = "첫 번째 탭을 클릭했을 때 보여줄 글을 여기에 적어주세요.";
const LEFT_IMAGE = "/16.png";
const CENTER_IMAGE = "/7.png"; // 네루
const GUEST_IMAGE = "/8.png"; // 기갈죠

function timeAgo(iso: string) {
  const min = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return "방금";
  if (min < 60) return `${min}분`;
  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour}시간`;
  const day = Math.floor(hour / 24);
  if (day < 7) return `${day}일`;
  return new Date(iso).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" });
}

export default function Home() {
  const [rightOpen, setRightOpen] = useState(false); // 오른쪽 캐릭터: 말풍선
  const [openWindow, setOpenWindow] = useState<WindowName>(null); // 창은 하나만
  const [entries, setEntries] = useState<Entry[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await getEntries();
    if (res.ok) {
      setEntries(res.entries);
      setError("");
    } else {
      setError("불러오기 실패: " + res.error);
    }
  }

  function toggleWindow(name: Exclude<WindowName, null>) {
    if (openWindow === name) {
      setOpenWindow(null); // 같은 걸 또 누르면 닫기
      return;
    }
    setOpenWindow(name); // 다른 걸 누르면 기존 창은 자동으로 닫힘
    if (name === "guest") load();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const message = String(new FormData(form).get("message") ?? "");

    setSending(true);
    try {
      const res = await addEntry(message);
      if (!res.ok) {
        setError("남기기 실패: " + res.error);
      } else {
        form.reset();
        await load();
      }
    } catch {
      setError("서버와 통신하지 못했어요.");
    } finally {
      setSending(false);
    }
  }

  const boardOpen = openWindow === "board";
  const guestOpen = openWindow === "guest";

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
      <main className="flex flex-1 flex-col items-center gap-4 px-4 pb-72 pt-10">
        {/* 게시판 (왼쪽 사진) */}
        <div className={`w-full max-w-xl ${boardOpen ? "block" : "hidden"}`}>
          <div className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 sm:p-8">
            <p className="whitespace-pre-line text-center text-sm leading-8 tracking-wide text-neutral-700">
              {BOARD_TEXT}
            </p>
          </div>
        </div>

        {/* 방명록 (원 자리 사진) */}
        <div className={`w-full max-w-xl ${guestOpen ? "block" : "hidden"}`}>
          <div className="rounded-3xl bg-white/90 px-5 py-4 shadow-lg ring-1 ring-black/5">
            <p className="text-sm font-semibold">댓글 {entries.length}개</p>

            <form
              onSubmit={handleSubmit}
              className="mt-3 flex items-center gap-3 border-b border-neutral-200 pb-3"
            >
              <input
                name="message"
                placeholder="댓글 달기..."
                maxLength={300}
                required
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400"
              />
              <button
                type="submit"
                disabled={sending}
                className="shrink-0 text-sm font-semibold text-black transition hover:text-neutral-500 disabled:opacity-40"
              >
                {sending ? "..." : "게시"}
              </button>
            </form>

            {error && <p className="mt-3 text-xs text-red-500">{error}</p>}

            <ul className="mt-4 max-h-[40vh] space-y-4 overflow-y-auto pr-1">
              {entries.map((e) => (
                <li key={e.id}>
                  <p className="break-words text-sm leading-5">
                    <span className="mr-2 font-semibold">{e.name}</span>
                    <span className="whitespace-pre-wrap">{e.message}</span>
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    {timeAgo(e.created_at)}
                  </p>
                </li>
              ))}
              {entries.length === 0 && !error && (
                <li className="py-2 text-center text-sm text-neutral-400">
                  아직 댓글이 없어요.
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* 빨간 원 자리 사진: 누르면 방명록 */}
        <div className="fixed left-[34%] top-[56%] z-20 -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={() => toggleWindow("guest")}
            aria-label="방명록 열기"
            aria-expanded={guestOpen}
            className="cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <Image
              src={GUEST_IMAGE}
              alt="방명록"
              width={120}
              height={120}
              className="h-auto w-12 object-contain sm:w-16"
            />
          </button>
        </div>

        {/* 중앙에서 오른쪽으로 치우친 사진 */}
        <div className="fixed bottom-[12vh] left-[60%] z-10 -translate-x-1/2">
          <Image
            src={CENTER_IMAGE}
            alt="중앙 사진"
            width={180}
            height={180}
            className="h-auto w-20 object-contain sm:w-32"
          />
        </div>

        {/* 오른쪽 캐릭터 + 말풍선 */}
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

        {/* 왼쪽 사진 (게시판) */}
        <div className="fixed bottom-0 left-0 z-20">
          <button
            onClick={() => toggleWindow("board")}
            aria-label="게시판 열기"
            aria-expanded={boardOpen}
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