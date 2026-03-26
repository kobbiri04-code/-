import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoEdit AI - 유튜브 자동 편집 플랫폼",
  description: "AI 기반 유튜브 쇼츠 자동 편집 플랫폼. 영상을 업로드하면 AI가 자막, 편집점, 나레이션을 자동으로 처리합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
