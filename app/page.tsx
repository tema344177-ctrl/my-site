"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { checkPassword } from "./actions";

export default function Intro() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
      }
    } catch {
      setError("잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-white p-6">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="intro-image block cursor-pointer"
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

      <form
        onSubmit={handleSubmit}
        className={`fixed bottom-10 left-1/2 flex w-full max-w-xs -translate-x-1/2 flex-col items-center gap-3 px-6 transition-all duration-500 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <input  
          type="password"
          name="password"
          placeholder="비밀번호"
          autoComplete="off"
          required
          className="w-full rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-center text-sm outline-none transition focus:border-black"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-black py-2.5 text-sm text-white transition hover:bg-neutral-700 disabled:opacity-50"
        >
          {loading ? "확인 중..." : "입장"}
        </button>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </form>
    </main>
  );
}