import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

// TS 知识点：Props 类型直接用已有的 interface，不重复定义
interface PostCardProps {
  post: PostMeta;
}

// 把日期字符串格式化为中文日期（纯工具函数，便于复用）
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostCard({ post }: PostCardProps) {
  return (
    // article 本身不是链接，内部分开放置可点击区域
    <article className="group rounded-xl border border-gray-200 p-6 transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:hover:border-blue-600">
      {/* 系列标签和 tag 标签：独立的链接，不嵌套在文章链接内 */}
      {(post.series || post.tags.length > 0) && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {post.series && (
            <Link
              href={`/series/${encodeURIComponent(post.series)}`}
              className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50"
            >
              <span>系列</span>
              <span className="font-semibold">{post.series}</span>
              {post.seriesOrder && (
                <span className="text-indigo-400 dark:text-indigo-500">
                  #{post.seriesOrder}
                </span>
              )}
            </Link>
          )}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* 文章主体：标题、摘要、日期整体可点击跳转 */}
      <Link href={`/posts/${post.slug}`} className="block">
        <h2 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          {post.title}
        </h2>
        <p className="mb-4 line-clamp-2 text-gray-600 dark:text-gray-400">
          {post.excerpt}
        </p>
        <time
          dateTime={post.date}
          className="text-sm text-gray-400 dark:text-gray-500"
        >
          {formatDate(post.date)}
        </time>
      </Link>
    </article>
  );
}
