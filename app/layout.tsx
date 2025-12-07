import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "AutoMotivator Pro - YouTube 영상 자동 생성",
  description: "AI를 활용한 완전 자동화 YouTube 영상 생성 플랫폼. Gemini API로 스크립트 생성, TTS 나레이션, 자동 영상 편집까지.",
  keywords: ["YouTube", "영상 자동화", "AI", "콘텐츠 생성", "자기계발", "동기부여"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
