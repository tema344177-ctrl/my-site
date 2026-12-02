
import Link from "next/link";
import Image from "next/image";

export default function Intro() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-white p-6">
      <Link
        href="/home"
        className="intro-image block"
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
      </Link>

      <style jsx>{`
        .intro-image {
          opacity: 0;
          transform: translateY(-100px);
          animation: introDrop 2s cubic-bezier(0.22, 1, 0.36, 1)
            forwards;
        }

        @keyframes introDrop {
          0% {
            opacity: 0;
            transform: translateY(-100px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-image {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
