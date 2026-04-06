import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADEN Ventures | 사업자 자금·투자 연결 플랫폼",
  description:
    "사업자와 투자자를 연결하고, 금융지원과 정책자금 활용 방안을 제시하는 실전형 비즈니스 플랫폼",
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