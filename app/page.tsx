import Image from "next/image";

export default function Intro() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-6">
      <Image
        src="/intro.png"
        alt="입장하기"
        width={0}
        height={0}
        sizes="100vw"
        priority
        style={{ width: "auto", height: "auto", maxWidth: "90vw", maxHeight: "80vh" }}
      />
    </main>
  );
}