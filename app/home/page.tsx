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

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showBubble, setShowBubble] = useState(false);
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
        {/* 탭 클릭 시 나타나는 패널 */}
        <div
          className={`w-full max-w-xl ${
            selected !== null ? "block" : "hidden"
          }`}
        >
          <div className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 sm:p-8">
            {current?.kind === "text" && (
              <p className="whitespace-pre-line text-center text-sm leading-8 tracking-wide text-neutral-700">
                {current.text}
              </p>
            )}

            {current?.kind === "guestbook" && (
              <div>
                {/* 캐릭터 + 말풍선 */}
                <div className="flex items-end gap-3">
                  <Image
                    src="/guestbook-char.png"
                    alt="캐릭터"
                    width={96}
                    height={96}
                    className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
                  />
                  <div className="relative mb-3 rounded-2xl bg-neutral-900 px-4 py-2 text-sm text-white">
                    발자국을 남겨줘!
                    <div className="absolute -left-1.5 bottom-3 h-3 w-3 rotate-45 bg-neutral-900" />
                  </div>
                </div>

                {/* 작성 폼 */}
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <textarea
                    name="message"
                    placeholder="남기고 싶은 말"
                    maxLength={300}
                    required
                    rows={3}
                    className="w-full resize-none rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black"
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full rounded-full bg-black py-2.5 text-sm text-white transition hover:bg-neutral-700 disabled:opacity-50"
                  >
                    {sending ? "남기는 중..." : "남기기"}
                  </button>
                </form>

                {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

                {/* 글 개수 */}
                <p className="mt-6 text-xs text-neutral-400">
                  남겨진 글 {entries.length}개
                </p>

                {/* 글 목록 (채팅 말풍선) */}
                <ul className="mt-2 max-h-[40vh] space-y-3 overflow-y-auto pr-1">
                  {entries.map((e) => (
                    <li key={e.id} className="flex flex-col items-start">
                      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-neutral-100 px-4 py-3">
                        {e.name !== "익명" && (
                          <p className="text-xs font-semibold text-neutral-500">
                            {e.name}
                          </p>
                        )}
                        <p className="whitespace-pre-wrap text-sm leading-6 text-neutral-800">
                          {e.message}
                        </p>
                      </div>
                      <p className="mt-1 pl-2 text-[11px] text-neutral-400">
                        {new Date(e.created_at).toLocaleString("ko-KR", {
                          timeZone: "Asia/Seoul",
                        })}
                      </p>
                    </li>
                  ))}
                  {entries.length === 0 && !error && (
                    <li className="py-4 text-center text-sm text-neutral-400">
                      아직 남겨진 글이 없어요.
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* 캐릭터와 말풍선 */}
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