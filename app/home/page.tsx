
"use client";

import Image from "next/image";
import { useState } from "react";
import { addEntry, getEntries } from "./actions";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

type Entry = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

type WindowName = "board" | "guest" | "bubble" | null;

const LEFT_IMAGE = "/9.png";
const CENTER_IMAGE = "/7.png";
const GUEST_IMAGE = "/8.png";

function timeAgo(iso: string) {
  const min = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return "방금";
  if (min < 60) return `${min}분`;
  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour}시간`;
  const day = Math.floor(hour / 24);
  if (day < 7) return `${day}일`;
  return new Date(iso).toLocaleDateString("ko-KR", {
    timeZone: "Asia/Seoul",
  });
}

export default function Home() {
  const [openWindow, setOpenWindow] = useState<WindowName>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const [letter, setLetter] = useState("");
  const [letterError, setLetterError] = useState("");

  async function load() {
    const res = await getEntries();

    if (res.ok) {
      setEntries(res.entries);
      setError("");
    } else {
      setError("불러오기 실패: " + res.error);
    }
  }

  async function loadLetter() {
    try {
      const res = await fetch("/api/letter", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("편지를 불러오지 못했어요.");
      }

      const data = await res.json();
      setLetter(data.content);
      setLetterError("");
    } catch {
      setLetterError("편지를 불러오지 못했어요. 파일 위치를 확인해 주세요.");
    }
  }

  function toggleWindow(name: Exclude<WindowName, null>) {
    if (openWindow === name) {
      setOpenWindow(null);
      return;
    }

    setOpenWindow(name);

    if (name === "guest") load();
    if (name === "board") loadLetter();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const message = String(
      new FormData(form).get("message") ?? ""
    );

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
  const bubbleOpen = openWindow === "bubble";

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
      <main className="flex flex-1 flex-col items-center gap-4 px-4 pb-72 pt-10">

        {/* 아이젠 - 편지 게시판 */}
        <div className={`w-full max-w-xl ${boardOpen ? "block" : "hidden"}`}>
          <div className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 sm:p-8">

            {letterError ? (
              <p className="py-6 text-center text-sm text-red-500">
                {letterError}
              </p>
            ) : (
              <article className="text-sm leading-8 tracking-wide text-neutral-700 sm:text-base">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkBreaks]}
                  components={{
                    h1: ({ children }) => (
                      <h1 className="mb-6 text-center text-2xl font-bold text-neutral-900">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="mb-4 mt-8 text-lg font-bold text-neutral-900">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="mb-3 mt-6 text-base font-bold text-neutral-900">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="mb-5 whitespace-pre-wrap">
                        {children}
                      </p>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold text-neutral-900">
                        {children}
                      </strong>
                    ),
                    em: ({ children }) => (
                      <em className="italic">{children}</em>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="my-5 border-l-2 border-neutral-300 pl-4 text-neutral-500">
                        {children}
                      </blockquote>
                    ),
                    hr: () => (
                      <hr className="my-7 border-neutral-200" />
                    ),
                    ul: ({ children }) => (
                      <ul className="mb-5 ml-5 list-disc space-y-2">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="mb-5 ml-5 list-decimal space-y-2">
                        {children}
                      </ol>
                    ),
                    a: ({ children, href }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {children}
                      </a>
                    ),
                  }}
                >
                  {letter}
                </ReactMarkdown>
              </article>
            )}

          </div>
        </div>

        {/* 기갈죠 - 방명록 */}
        <div className={`w-full max-w-xl ${guestOpen ? "block" : "hidden"}`}>
          <div className="rounded-3xl bg-white/90 px-5 py-4 shadow-lg ring-1 ring-black/5">
            <p className="text-sm font-semibold">
              댓글 {entries.length}개
            </p>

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

            {error && (
              <p className="mt-3 text-xs text-red-500">{error}</p>
            )}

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
                <li className="py-2 text-center text-sm text-neutral-400"></li>
              )}
            </ul>
          </div>
        </div>

              {/* 기갈죠 - 방명록 */}
        <div className={`w-full max-w-xl ${guestOpen ? "block" : "hidden"}`}>
          <div className="rounded-3xl bg-white/90 p-4 shadow-lg ring-1 ring-black/5 sm:p-5">
            <p className="mb-3 px-1 text-sm font-semibold">
              댓글 {entries.length}개
            </p>

            {/* 입력 카드 */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/10"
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
                className="shrink-0 rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-700 disabled:opacity-40"
              >
                {sending ? "..." : "게시"}
              </button>
            </form>

            {error && <p className="mt-3 px-1 text-xs text-red-500">{error}</p>}

            {/* 댓글 카드 목록 */}
            <ul className="mt-4 max-h-[45vh] space-y-3 overflow-y-auto pr-1">
              {entries.map((e) => (
                <li
                  key={e.id}
                  className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/10"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
                    {e.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-semibold">
                        {e.name}
                      </span>
                      <span className="shrink-0 text-xs text-neutral-400">
                        {timeAgo(e.created_at)}
                      </span>
                    </div>
                    <p className="mt-1 break-words whitespace-pre-wrap text-sm leading-6 text-neutral-700">
                      {e.message}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 네루 */}
        <div className={`fixed bottom-[12vh] left-[60%] z-10 -translate-x-1/2 ${boardOpen ? "hidden" : ""}`}>
          <Image
            src={CENTER_IMAGE}
            alt="네루"
            width={180}
            height={180}
            className="h-auto w-20 object-contain sm:w-32"
          />
        </div>

        {/* 우르키오라 */}
        <div className={`fixed bottom-0 right-0 z-20 flex flex-col items-end ${boardOpen ? "hidden" : ""}`}>
          <div
            className={`mb-3 mr-4 max-w-[240px] origin-bottom-right transition-all duration-500 ease-out sm:max-w-[300px] ${
              bubbleOpen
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
            onClick={() => toggleWindow("bubble")}
            aria-label="말풍선 열기"
            aria-expanded={bubbleOpen}
            className="flip-card cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <div className={`flip-inner ${bubbleOpen ? "flipped" : ""}`}>
              <Image
                src="/dnfmzldhfk.png"
                alt="우르키오라"
                width={180}
                height={180}
                className="flip-face h-auto w-24 object-contain sm:w-40"
              />

              <div className="flip-face flip-back">
                <Image
                  src="/10.png"
                  alt="우르키오라 뒷면"
                  width={380}
                  height={380}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </button>
        </div>

        {/* 아이젠 - 편지 열기 */}
        <div className={`fixed bottom-0 left-0 z-20 ${boardOpen ? "hidden" : ""}`}>
          <button
            onClick={() => toggleWindow("board")}
            aria-label="편지 열기"
            aria-expanded={boardOpen}
            className="cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <Image
              src={LEFT_IMAGE}
              alt="아이젠"
              width={180}
              height={180}
              className="h-auto w-24 object-contain sm:w-40"
            />
          </button>
        </div>

        {/* 편지 닫기 버튼 */}
       {boardOpen && (
  <button
    onClick={() => setOpenWindow(null)}
    aria-label="편지 닫기"
    className="fixed right-5 top-5 z-30 transition-transform hover:scale-110"
  >
    <Image
      src="/1.png"
      alt="닫기"
      width={36}
      height={36}
      className="h-9 w-9 object-contain"
    />
  </button>
)}

      </main>
    </div>
  );
}
