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

  // 统计每个标签的文章数量
  // TS 知识点：Record<string, number> 等价于 { [key: string]: number }
  const tagCounts: Record<string, number> = {};
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    });
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        标签
      </h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">
        共 {tags.length} 个标签
      </p>

      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${encodeURIComponent(tag)}`}
            className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm transition-all hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 dark:border-gray-700 dark:hover:border-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400"
          >
            <span className="text-gray-700 dark:text-gray-300">{tag}</span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-700 dark:text-gray-400">
              {tagCounts[tag]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
