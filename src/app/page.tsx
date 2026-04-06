import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 6);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      {/* Hero */}
      <section className="mb-16">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-blue-500/25">
            M
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Mary&apos;s Blog
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Agent Developer
            </p>
          </div>
        </div>
        <p className="max-w-lg text-base leading-relaxed text-gray-600 dark:text-gray-400">
          Agent 开发工程师，在 vibe coding 时代补全前端技能。主写 Agent 开发，顺带记录 TS / Next.js 的学习过程。
        </p>
        <div className="mt-5 flex gap-3">
          <Link
            href="/posts"
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
          >
            阅读文章
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            关于我
          </Link>
        </div>
      </section>

      {/* 最新文章 */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            最新文章
          </h2>
          {allPosts.length > 6 && (
            <Link
              href="/posts"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              查看全部 →
            </Link>
          )}
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">暂无文章</p>
        ) : (
          <div className="relative ml-0 space-y-4 md:ml-5 md:border-l md:border-gray-200 md:pl-5 md:dark:border-gray-800">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
