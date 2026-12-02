
import Link from "next/link";
import Image from "next/image";

export default function Intro() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-white p-6">
      <Link href="/home" className="intro-image block">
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
      </Link>
    </main>
  );
}
