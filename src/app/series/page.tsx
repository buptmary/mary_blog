import type { Metadata } from "next";
import Link from "next/link";
import { getAllSeries, getPostsBySeries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "系列",
  description: "按系列浏览文章",
};

export default function SeriesPage() {
  const allSeries = getAllSeries();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        系列文章
      </h1>
      <p className="mb-10 text-gray-500 dark:text-gray-400">
        共 {allSeries.length} 个系列
      </p>

      <div className="grid gap-6">
        {allSeries.map((series) => {
          const posts = getPostsBySeries(series);
          return (
            <Link
              key={series}
              href={`/series/${encodeURIComponent(series)}`}
              className="group block rounded-xl border border-gray-200 p-6 transition-all hover:border-indigo-300 hover:shadow-md dark:border-gray-700 dark:hover:border-indigo-600"
            >
              {/* 系列名 */}
              <h2 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {series}
              </h2>

              {/* 文章数 */}
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                共 {posts.length} 篇文章
              </p>

              {/* 文章列表预览 */}
              <ol className="space-y-1">
                {posts.map((post) => (
                  <li key={post.slug} className="flex items-center gap-2 text-sm">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                      {post.seriesOrder}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {post.title}
                    </span>
                  </li>
                ))}
              </ol>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
