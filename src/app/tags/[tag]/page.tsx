import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getAllTags } from "@/lib/posts";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({ tag: encodeURIComponent(tag) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  return {
    title: `#${decodedTag}`,
    description: `所有带有 "${decodedTag}" 标签的文章`,
  };
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);

  const allTags = getAllTags();
  if (!allTags.includes(decodedTag)) notFound();

  const posts = getAllPosts().filter((post) => post.tags.includes(decodedTag));

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <Link
        href="/tags"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300"
      >
        ← 所有标签
      </Link>

      <div className="mb-10 mt-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          #{decodedTag}
        </h1>
        <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">共 {posts.length} 篇</p>
      </div>

      <div className="space-y-0">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/posts/${post.slug}`}
            className="group flex items-start gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
          >
            <time
              dateTime={post.date}
              className="mt-0.5 w-24 shrink-0 text-right text-xs tabular-nums text-gray-400 dark:text-gray-500"
            >
              {formatDate(post.date)}
            </time>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 transition-colors">
                {post.title}
              </p>
              {post.series && (
                <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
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
    </div>
  );
}
