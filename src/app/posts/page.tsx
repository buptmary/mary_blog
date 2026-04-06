import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "文章",
  description: "所有博客文章",
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function PostsPage() {
  const posts = getAllPosts();

  // 按年份分组
  const groups: Record<string, typeof posts> = {};
  for (const post of posts) {
    const year = new Date(post.date).getFullYear().toString();
    if (!groups[year]) groups[year] = [];
    groups[year].push(post);
  }
  const years = Object.keys(groups).sort((a, b) => Number(b) - Number(a));

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">文章</h1>
        <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">共 {posts.length} 篇</p>
      </div>

      <div className="space-y-12">
        {years.map((year) => (
          <section key={year}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-300 dark:text-gray-600">
              {year}
            </p>
            <div className="space-y-0">
              {groups[year].map((post) => (
                <Link
                  key={post.slug}
                  href={`/posts/${post.slug}`}
                  className="group flex items-start gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <time
                    dateTime={post.date}
                    className="mt-0.5 w-20 shrink-0 text-right text-xs tabular-nums text-gray-400 dark:text-gray-500"
                  >
                    {formatDate(post.date).slice(5)}
                  </time>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </p>
                    {post.series && (
                      <p className="mt-0.5 truncate text-xs text-gray-400 dark:text-gray-500">
                        {post.series} #{post.seriesOrder}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-gray-300 dark:text-gray-600">
                    {post.readingTime}m
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
