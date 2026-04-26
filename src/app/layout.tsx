import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchButton from "@/components/SearchButton";
import { getAllPosts } from "@/lib/posts";
import "katex/dist/katex.min.css";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  // 无法访问 Google Fonts 时回退到系统字体
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  display: "swap",
  preload: false,
});

// Next.js 的 Metadata API：自动生成 <head> 里的 SEO 标签
export const metadata: Metadata = {
  title: {
    default: "Mary's Blog",
    template: "%s | Mary's Blog",
  },
  description: "Agent 开发工程师的技术博客，主写 Agent 开发，顺带记录 TypeScript / Next.js 学习过程。",
  openGraph: {
    title: "Mary's Blog",
    description: "Agent 开发工程师的技术博客",
    siteName: "Mary's Blog",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mary's Blog",
    description: "Agent 开发工程师的技术博客",
  },
};

// TS 知识点：children 的类型是 React.ReactNode
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const posts = getAllPosts();

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geist.className} flex min-h-screen flex-col bg-white antialiased dark:bg-gray-900`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <SearchButton posts={posts} />
        </ThemeProvider>
      </body>
    </html>
  );
}
