import Link from "next/link";
import Image from "next/image";

export default function Intro() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-6">
      <Link href="/home" aria-label="입장하기">
        <Image
          src="/intro.jpg"
          alt="입장하기"
          width={0}
          height={0}
          sizes="100vw"
          priority
          style={{ width: "auto", height: "auto", maxWidth: "90vw", maxHeight: "80vh" }}
        />
      </Link>
    </main>
  );
}