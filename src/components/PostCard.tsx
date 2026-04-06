import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

interface PostCardProps {
  post: PostMeta;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group relative">
      {/* 左边时间线装饰 */}
      <div className="absolute -left-[21px] top-[22px] hidden h-2.5 w-2.5 rounded-full border-2 border-blue-500 bg-white group-hover:bg-blue-500 dark:border-blue-400 dark:bg-gray-900 dark:group-hover:bg-blue-400 md:block" />

      <Link href={`/posts/${post.slug}`} className="block">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50 dark:hover:border-gray-700 dark:hover:shadow-lg">
          {/* 日期 */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400 dark:text-gray-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingTime} 分钟</span>
          </div>

          {/* 标题 */}
          <h2 className="mt-1.5 text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {post.title}
          </h2>

          {/* 摘要 */}
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            {post.excerpt}
          </p>

          {/* 标签 */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {post.series && (
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                {post.series}
                {post.seriesOrder && (
                  <span className="text-indigo-400 dark:text-indigo-500">#{post.seriesOrder}</span>
                )}
              </span>
            )}
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500 dark:bg-gray-700 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
