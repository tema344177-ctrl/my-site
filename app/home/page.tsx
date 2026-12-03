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

type Item = {
  label: string;
  kind: "text" | "guestbook";
  text: string;
};

const items: Item[] = [
  {
    label: "게시판",
    kind: "text",
    text: "첫 번째 탭을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    label: "소개",
    kind: "text",
    text: "두 번째 탭을 클릭했을 때 보여줄 글을 여기에 적어주세요.",
  },
  {
    label: "방명록",
    kind: "guestbook",
    text: "",
  },
];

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
  const [selected, setSelected] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false); // 캐릭터 클릭 시 메뉴 + 말풍선
  const [entries, setEntries] = useState<Entry[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const current = selected !== null ? items[selected] : null;

  async function load() {
    const res = await getEntries();
    if (res.ok) {
      setEntries(res.entries);
      setError("");
    } else {
      setError("불러오기 실패: " + res.error);
    }
  }

  function handleTab(index: number) {
    if (selected === index) {
      setSelected(null);
      return;
    }
    setSelected(index);
    if (items[index].kind === "guestbook") load();
  }

  function handleCharacter() {
    if (menuOpen) setSelected(null); // 메뉴를 닫을 때 열린 글도 같이 닫기
    setMenuOpen(!menuOpen);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") ?? "");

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

  return (
    <div
      className="flex min-h-screen flex-col text-neutral-900 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/mundo.png')" }}
    >
      <main className="flex flex-1 flex-col items-center px-4 pb-72 pt-10">
        {/* 게시판 / 소개 */}
        <div
          className={`w-full max-w-xl ${
            current?.kind === "text" ? "block" : "hidden"
          }`}
        >
          <div className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 sm:p-8">
            <p className="whitespace-pre-line text-center text-sm leading-8 tracking-wide text-neutral-700">
              {current?.kind === "text" ? current.text : ""}
            </p>
          </div>
        </div>

        {/* 방명록 */}
        <div
          className={`w-full max-w-xl ${
            current?.kind === "guestbook" ? "block" : "hidden"
          }`}
        >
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

            <ul className="mt-4 max-h-[50vh] space-y-4 overflow-y-auto pr-1">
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

        {/* 캐릭터 + 메뉴 + 말풍선 */}
        <div className="fixed bottom-0 right-0 z-20 flex flex-col items-end">
          {/* 말풍선 */}
          <div
            className={`mb-3 mr-4 max-w-[240px] origin-bottom-right transition-all duration-500 ease-out sm:max-w-[300px] ${
              menuOpen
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

          {/* 메뉴 버튼 (캐릭터 위) */}
          <div
            className={`mb-3 mr-4 flex flex-col items-end gap-2 transition-all duration-500 ease-out ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            {items.map((item, index) => (
              <button
                key={item.label}
                onClick={() => handleTab(index)}
                aria-expanded={selected === index}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  selected === index
                    ? "bg-white/90 text-black shadow"
                    : "bg-black/40 text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)] hover:bg-white/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 캐릭터 */}
          <button
            onClick={handleCharacter}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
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
      </main>

   
    </div>
  );
}