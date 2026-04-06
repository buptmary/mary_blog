"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

interface Props {
  posts: PostMeta[];
  allCount: number;
  series: { name: string; count: number }[];
}

function formatDate(dateStr: string, short = false): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", short
    ? { month: "2-digit", day: "2-digit" }
    : { year: "numeric", month: "2-digit", day: "2-digit" }
  );
}

// ─── 方案 B：渐变 Hero + 卡片列表 ────────────────────────────────────────────
function VariantB({ posts, allCount, series }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      {/* Hero 渐变背景 */}
      <section className="relative mb-16 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 px-8 py-14 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950">
        {/* 装饰光晕 */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
            Agent Developer
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-300">
            Mary&apos;s Blog
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            专注 Agent 开发，在 vibe coding 时代补全前端技能。记录 TypeScript、Next.js 与 AI 工程的第一手体验。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/posts"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-900/50 transition-all hover:bg-blue-500 hover:shadow-blue-700/50"
            >
              阅读文章
            </Link>
            <Link href="/about"
              className="rounded-xl border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all hover:bg-white/20"
            >
              关于我
            </Link>
          </div>
        </div>
      </section>

      {/* 系列标签 */}
      {series.length > 0 && (
        <section className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">系列</p>
          <div className="flex flex-wrap gap-2">
            {series.map(s => (
              <Link key={s.name} href={`/series/${encodeURIComponent(s.name)}`}
                className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-sm font-medium text-gray-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-blue-600 dark:hover:bg-blue-950 dark:hover:text-blue-300"
              >
                {s.name}
                <span className="rounded-full bg-gray-200 px-1.5 py-0.5 text-xs text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                  {s.count}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 文章列表：带左侧色条 */}
      <section>
        <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">最新文章</p>
        <div className="space-y-3">
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/posts/${post.slug}`}
              className="group flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gray-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
            >
              <div
                className="mt-1 w-1 shrink-0 rounded-full"
                style={{ background: ["#3b82f6","#8b5cf6","#06b6d4","#10b981","#f59e0b"][i % 5] }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <time className="shrink-0 text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                    {formatDate(post.date, true)}
                  </time>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        {allCount > posts.length && (
          <Link href="/posts" className="mt-5 block text-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
            查看全部 {allCount} 篇 →
          </Link>
        )}
      </section>
    </div>
  );
}

// ─── 方案 C：终端/开发者风 ────────────────────────────────────────────────────
function VariantC({ posts, allCount }: Props) {
  const now = new Date().toISOString().slice(0, 10);
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 font-mono">
      {/* 终端风头部 */}
      <section className="mb-14">
        <div className="mb-5 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-600">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-2">~/mary-blog — zsh</span>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-950">
          <p className="text-xs text-gray-400 dark:text-gray-600">$ whoami</p>
          <p className="mt-1 text-2xl font-bold text-green-600 dark:text-green-400">mary</p>

          <p className="mt-4 text-xs text-gray-400 dark:text-gray-600">$ cat about.txt</p>
          <div className="mt-1 space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <p><span className="text-blue-500 dark:text-blue-400">role:</span>      Agent Developer</p>
            <p><span className="text-blue-500 dark:text-blue-400">focus:</span>     AI Agents, TypeScript, Next.js</p>
            <p><span className="text-blue-500 dark:text-blue-400">learning:</span>  OpenClaw source code</p>
            <p><span className="text-blue-500 dark:text-blue-400">blog:</span>      <Link href="/posts" className="text-cyan-600 underline hover:text-cyan-500 dark:text-cyan-400">/posts</Link></p>
          </div>

          <p className="mt-4 text-xs text-gray-400 dark:text-gray-600">$ date</p>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{now}</p>

          <p className="mt-4 text-xs text-gray-400 dark:text-gray-600">$ <span className="cursor-blink">▌</span></p>
        </div>
      </section>

      {/* 文章列表：ls 风格 */}
      <section>
        <p className="mb-2 text-xs text-gray-400 dark:text-gray-600">$ ls -lt posts/ <span className="text-gray-300 dark:text-gray-700">| head -{posts.length}</span></p>
        <div className="rounded-xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950 overflow-hidden">
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/posts/${post.slug}`}
              className="group flex items-start gap-3 border-b border-gray-100 px-4 py-3 transition-colors last:border-0 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-900"
            >
              <span className="w-5 shrink-0 text-center text-xs text-gray-400 dark:text-gray-600 mt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="shrink-0 text-xs tabular-nums text-gray-400 dark:text-gray-500 mt-0.5">
                {formatDate(post.date, true)}
              </span>
              <span className="min-w-0 flex-1 text-sm text-cyan-700 group-hover:text-cyan-600 dark:text-cyan-400 dark:group-hover:text-cyan-300 transition-colors truncate">
                {post.slug}.md
              </span>
              <span className="hidden shrink-0 max-w-[40%] truncate text-sm text-gray-600 dark:text-gray-400 sm:block">
                {post.title}
              </span>
            </Link>
          ))}
        </div>

        {allCount > posts.length && (
          <p className="mt-3 text-xs text-gray-400 dark:text-gray-600">
            ...还有 {allCount - posts.length} 篇。
            <Link href="/posts" className="ml-1 text-cyan-600 underline hover:text-cyan-500 dark:text-cyan-400">
              查看全部
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}

// ─── 切换器 ──────────────────────────────────────────────────────────────────
const VARIANTS = [
  { id: "B", label: "渐变", title: "方案 B：渐变 Hero + 卡片" },
  { id: "C", label: "终端", title: "方案 C：终端开发者风" },
] as const;

type VariantId = "B" | "C";

export default function HomeVariants(props: Props) {
  const [active, setActive] = useState<VariantId>("B");

  // 从 localStorage 恢复上次选择
  useEffect(() => {
    const saved = localStorage.getItem("home-variant") as VariantId | null;
    if (saved && ["B", "C"].includes(saved)) setActive(saved);
  }, []);

  const handleSwitch = (id: VariantId) => {
    setActive(id);
    localStorage.setItem("home-variant", id);
  };

  return (
    <>
      {active === "B" && <VariantB {...props} />}
      {active === "C" && <VariantC {...props} />}

      {/* 浮动切换器 */}
      <div className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2">
        <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white/90 p-1 shadow-lg shadow-black/10 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/90">
          {VARIANTS.map(v => (
            <button
              key={v.id}
              onClick={() => handleSwitch(v.id)}
              title={v.title}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                active === v.id
                  ? "bg-gray-900 text-white shadow-sm dark:bg-white dark:text-gray-900"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
