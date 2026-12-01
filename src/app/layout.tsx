import "./globals.css";
import React from "react";
import { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/components/QueryProvider";

export const metadata = { title: "ggYu | 오늘의 퀴즈 챌린지", description: "즐거운 퀴즈 세상 ggYu에서 오늘의 챌린지에 도전해 보세요." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><head><meta name="viewport" content="width=device-width, initial-scale=1" /></head><body><div className="site-shell font-pretendard"><QueryProvider>{children}</QueryProvider><Footer /></div></body></html>;
}
