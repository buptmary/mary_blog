import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSeries, getPostsBySeries } from "@/lib/posts";

interface PageProps {
  params: Promise<{ series: string }>;
}

export async function generateStaticParams() {
  const allSeries = getAllSeries();
  return allSeries.map((series) => ({ series: encodeURIComponent(series) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { series } = await params;
  const decoded = decodeURIComponent(series);
  return {
    title: `系列：${decoded}`,
    description: `${decoded} 系列的所有文章`,
  };
}

export default async function SeriesDetailPage({ params }: PageProps) {
  const { series } = await params;
  const decodedSeries = decodeURIComponent(series);

  const allSeries = getAllSeries();
  if (!allSeries.includes(decodedSeries)) {
    notFound();
  }

  const posts = getPostsBySeries(decodedSeries);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/series"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
      >
        ← 所有系列
      </Link>

      {/* 系列标题 */}
      <div className="mb-10">
        <div className="mb-2 inline-flex items-center rounded-md bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
          系列文章
        </div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
          {decodedSeries}
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          共 {posts.length} 篇，按顺序阅读效果最佳
        </p>
      </div>

      {/* 文章列表 */}
      <ol className="space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/posts/${post.slug}`}
              className="group flex gap-4 rounded-xl border border-gray-200 p-5 transition-all hover:border-indigo-300 hover:shadow-md dark:border-gray-700 dark:hover:border-indigo-600"
            >
              {/* 序号 */}
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                {post.seriesOrder}
              </div>

              {/* 文章信息 */}
              <div className="flex-1 min-w-0">
                <h2 className="mb-1 font-semibold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {post.title}
                </h2>
                <p className="line-clamp-1 text-sm text-gray-500 dark:text-gray-400">
                  {post.excerpt}
                </p>
              </div>

              <span className="flex-shrink-0 self-center text-gray-400 transition-colors group-hover:text-indigo-500">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
