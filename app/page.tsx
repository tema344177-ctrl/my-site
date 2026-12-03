"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { checkPassword } from "./actions";

const HINT =
  "삶이라는 직업에 물에 빠진 서드 임팩트가 와도\n너를 화산만큼 사랑해";
const LENGTH = 4; // 비밀번호 글자 수 (칸 개수)

export default function Intro() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!value) return;

    setLoading(true);
    setError("");
    try {
      const res = await checkPassword(value);
      if (res.ok) {
        router.push("/home");
      } else {
        setError(res.error);
        setValue("");
        setShake(false);
        requestAnimationFrame(() => setShake(true));
        inputRef.current?.focus();
      }
    } catch {
      setError("잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-white p-6">
      <div className="relative">
        <div
          className={shake ? "shake" : ""}
          onAnimationEnd={() => setShake(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className={`block cursor-pointer transition duration-500 ${
              open ? "grayscale brightness-50" : ""
            }`}
          >
            <Image
              src="/intro.png"
              alt=""
              width={0}
              height={0}
              sizes="100vw"
              priority
              style={{
                width: "auto",
                height: "auto",
                maxWidth: "90vw",
                maxHeight: "80vh",
              }}
            />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`absolute left-1/2 top-1/2 flex w-full max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 px-4 transition-opacity duration-500 ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {/* 힌트: 칸 위, 글씨만 */}
          <p className="whitespace-pre-line text-center text-xs leading-relaxed text-white [text-shadow:0_0_6px_rgba(0,0,0,1),0_0_12px_rgba(0,0,0,0.9)]">
            {HINT}
          </p>

          {/* 칸 (ㅁㅁㅁㅁ) */}
          <div className="relative">
            <div className="flex gap-2">
              {Array.from({ length: LENGTH }).map((_, i) => (
                <div
                  key={i}
                  className={`flex h-12 w-10 items-center justify-center rounded-lg border bg-white/90 text-lg transition ${
                    focused && i === Math.min(value.length, LENGTH - 1)
                      ? "border-black"
                      : "border-neutral-300"
                  }`}
                >
                  {value[i] ? "●" : ""}
                </div>
              ))}
            </div>

            <input
              ref={inputRef}
              type="password"
              name="password"
              value={value}
              onChange={(e) => setValue(e.target.value.slice(0, LENGTH))}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              maxLength={LENGTH}
              autoComplete="off"
              aria-label="비밀번호"
              className="absolute inset-0 h-full w-full cursor-text opacity-0"
            />
          </div>

          <button
            type="submit"
            disabled={loading || value.length === 0}
            className="w-full max-w-[16rem] rounded-full bg-white py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200 active:scale-95 disabled:opacity-40"
          >
            {loading ? "확인 중..." : "확인"}
          </button>

          {/* 틀렸을 때: 빨간 글씨만 */}
          {error && (
            <p className="text-center text-sm font-medium text-red-500 [text-shadow:0_0_6px_rgba(0,0,0,1),0_0_12px_rgba(0,0,0,0.9)]">
              {error}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}