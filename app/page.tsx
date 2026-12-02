import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-8 text-white">
      <p className="tracking-[0.5em] text-orange-500">BLEACH</p>
      <h1 className="mt-4 text-5xl font-black tracking-widest sm:text-7xl">
        SOUL SOCIETY
      </h1>
      <p className="mt-4 text-zinc-400">소울 소사이어티에 온 걸 환영해</p>
      <Link
        href="/letters"
        className="mt-12 border border-orange-500 px-8 py-3 tracking-widest text-orange-500 transition hover:bg-orange-500 hover:text-black"
      >
        전령 (편지 보기)
      </Link>
    </main>
  );
}