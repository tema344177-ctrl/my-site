"use client";


import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { checkPassword } from "./actions";

const HINT = "서드 임팩트가 와도 너를 화산만큼 사랑해";

export default function Intro() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [showHint, setShowHint] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");

    setLoading(true);
    setError("");
    try {
      const res = await checkPassword(password);
      if (res.ok) {
        router.push("/home");
      } else {
        setError(res.error);
        setShake(false);
        requestAnimationFrame(() => setShake(true));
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
        {/* 사진 (흑백 + 흔들림) */}
        <div
          className={shake ? "shake" : ""}
          onAnimationEnd={() => setShake(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className={`block cursor-pointer transition duration-500 ${
              open ? "grayscale" : ""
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

        {/* 비밀번호 입력창 (사진 정중앙) */}
        <form
          onSubmit={handleSubmit}
          className={`absolute left-1/2 top-1/2 flex w-full max-w-[16rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 px-4 transition-opacity duration-500 ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            autoComplete="off"
            required
            className="w-full rounded-full border border-neutral-300 bg-white/90 px-5 py-2.5 text-center text-sm outline-none transition focus:border-black"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-black py-2.5 text-sm text-white transition hover:bg-neutral-700 disabled:opacity-50"
          >
            {loading ? "확인 중..." : "입장"}
          </button>

          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-white underline drop-shadow"
          >
            {showHint ? "힌트 닫기" : "힌트 보기"}
          </button>

          {showHint && (
            <p className="rounded-lg bg-white/90 px-3 py-1.5 text-xs text-neutral-700">
              {HINT}
            </p>
          )}
          {error && (
            <p className="rounded-lg bg-white/90 px-3 py-1.5 text-xs text-red-500">
              {error}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}