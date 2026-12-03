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

// 방명록 말풍선 옆에 붙는 사진 (public 폴더에 있는 파일 이름)
const AVATAR = "/12.png";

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

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showBubble, setShowBubble] = useState(false); // 우르키오라 말풍선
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
      {/* 네비게이션 바 (투명) */}
      <header className="sticky top-0 z-10 bg-transparent">
        <nav className="mx-auto flex max-w-xl items-center justify-center gap-2 px-4 py-3">
          {items.map((item, index) => (
            <button
              key={item.label}
              onClick={() => handleTab(index)}
              aria-expanded={selected === index}
              className={`rounded-full px-5 py-2 text-sm transition ${
                selected === index
                  ? "bg-white/90 text-black shadow"
                  : "text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)] hover:bg-white/20"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 pb-48 pt-4">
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
          {/* 입력 */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white/90 p-4 shadow-lg ring-1 ring-black/5"
          >
            <textarea
              name="message"
              placeholder="남기고 싶은 말"
              maxLength={300}
              required
              rows={2}
              className="w-full resize-none rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black"
            />
            <button
              type="submit"
              disabled={sending}
              className="mt-3 w-full rounded-full bg-black py-2.5 text-sm text-white transition hover:bg-neutral-700 disabled:opacity-50"
            >
              {sending ? "남기는 중..." : "남기기"}
            </button>
          </form>

          {error && (
            <p className="mt-3 rounded-lg bg-white/90 px-3 py-2 text-sm text-red-500">
              {error}
            </p>
          )}

          <p className="mt-6 text-xs text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
            남겨진 글 {entries.length}개
          </p>

          {/* 글 목록: 사진 + 말풍선 */}
          <ul className="mt-3 space-y-6">
            {entries.map((e, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={e.id}
                  className={`flex items-start gap-3 ${
                    right ? "flex-row-reverse" : ""
                  }`}
                >
                  {/* 말하는 사진 */}
                  <Image
                    src={AVATAR}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-full object-cover shadow-md ring-2 ring-white"
                  />

                  <div
                    className={`flex min-w-0 max-w-[78%] flex-col ${
                      right ? "items-end" : "items-start"
                    }`}
                  >
                    {/* 말풍선 */}
                    <div
                      className={`relative rounded-2xl px-4 py-3 shadow-md ${
                        right
                          ? "bg-neutral-900 text-white"
                          : "bg-white text-neutral-800"
                      }`}
                    >
                      {e.name !== "익명" && (
                        <p className="text-xs font-semibold opacity-60">
                          {e.name}
                        </p>
                      )}
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">
                        {e.message}
                      </p>
                      {/* 꼬리 (사진 쪽을 향함) */}
                      <div
                        className={`absolute top-4 h-3 w-3 rotate-45 ${
                          right
                            ? "-right-1.5 bg-neutral-900"
                            : "-left-1.5 bg-white"
                        }`}
                      />
                    </div>

                    <p className="mt-2 px-1 text-[11px] text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
                      {new Date(e.created_at).toLocaleString("ko-KR", {
                        timeZone: "Asia/Seoul",
                      })}
                    </p>
                  </div>
                </li>
              );
            })}
            {entries.length === 0 && !error && (
              <li className="py-4 text-center text-sm text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
                아직 남겨진 글이 없어요.
              </li>
            )}
          </ul>
        </div>

        {/* 우르키오라 (방명록과 별개) */}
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

          {/* 캐릭터 */}
          <button
            onClick={() => setShowBubble(!showBubble)}
            aria-label="캐릭터 말풍선 열기"
            aria-expanded={showBubble}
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

      {/* 푸터 */}
      <footer className="py-10 text-center text-xs text-white">
        © 견우 S2 퇴근
      </footer>
    </div>
  );
}