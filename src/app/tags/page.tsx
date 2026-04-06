import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "标签",
  description: "按标签浏览文章",
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getAllPosts();

  const tagCounts: Record<string, number> = {};
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    });
  });

  // 按文章数降序排列
  const sortedTags = [...tags].sort((a, b) => (tagCounts[b] ?? 0) - (tagCounts[a] ?? 0));

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">标签</h1>
        <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">共 {tags.length} 个</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {sortedTags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${encodeURIComponent(tag)}`}
            className="group flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-sm transition-all hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-blue-700 dark:hover:bg-blue-950/30"
          >
            <span className="font-medium text-gray-700 group-hover:text-blue-700 dark:text-gray-300 dark:group-hover:text-blue-300 transition-colors">
              {tag}
            </span>
            <span className="rounded-full bg-gray-200 px-1.5 py-0.5 text-xs tabular-nums text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 dark:bg-gray-700 dark:text-gray-400 dark:group-hover:bg-blue-900 dark:group-hover:text-blue-400 transition-colors">
              {tagCounts[tag]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
