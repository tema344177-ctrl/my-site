import type { Metadata } from "next";
import { Jua, Gowun_Dodum, Hi_Melody } from "next/font/google";
import "./globals.css";

// 제목·버튼용 (통통한 한글)
const jua = Jua({
  weight: "400",
  preload: false,
  variable: "--font-jua",
});
// 본문·방명록용
const dodum = Gowun_Dodum({
  weight: "400",
  preload: false,
  variable: "--font-dodum",
});
// 편지 내용용 (손글씨)
const melody = Hi_Melody({
  weight: "400",
  preload: false,
  variable: "--font-melody",
});

export const metadata: Metadata = {
  title: "500",
  description: "소울 소사이어티",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${dodum.variable} ${melody.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}