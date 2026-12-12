import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FG 论坛",
  description: "游戏、代码、翻译 —— 用 GitHub 账号登录的社区论坛",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="light">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
