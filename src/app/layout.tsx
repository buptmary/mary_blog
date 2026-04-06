import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

// Next.js 的 Metadata API：自动生成 <head> 里的 SEO 标签
export const metadata: Metadata = {
  title: {
    default: "Mary's Blog",
    // %s 会被子页面的标题替换，比如 "TypeScript 入门 | Mary's Blog"
    template: "%s | Mary's Blog",
  },
  description: "Agent 开发工程师的技术博客，主写 Agent 开发，顺带记录 TypeScript / Next.js 学习过程。",
};

// TS 知识点：children 的类型是 React.ReactNode
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geist.className} flex min-h-screen flex-col bg-white antialiased dark:bg-gray-900`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
