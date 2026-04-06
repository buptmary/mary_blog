import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs, getPostsBySeries } from "@/lib/posts";
import ArticleContent from "@/components/ArticleContent";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime: post.date,
        tags: post.tags,
      },
    };
  } catch {
    return { title: "文章不存在" };
  }
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  const seriesPosts = post.series ? getPostsBySeries(post.series) : [];

  return (
    <>
      <ReadingProgress />

      {/* 外层容器：宽屏时扩展为双栏布局 */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex gap-12">

          {/* 主内容区：始终保持正文最大宽度 */}
          <article className="min-w-0 flex-1">
            {/* 返回 */}
            <Link
              href="/posts"
              className="mb-10 inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300"
            >
              ← 文章列表
            </Link>

            {/* 文章头部 */}
            <header className="mb-10">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>·</span>
                <span>{post.readingTime} 分钟阅读</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500 transition-colors hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                {post.title}
              </h1>

              <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                {post.excerpt}
              </p>
            </header>

            {/* 系列导航 */}
            {post.series && seriesPosts.length > 1 && (
              <div className="mb-10 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  {post.series}
                </p>
                <ol className="space-y-1">
                  {seriesPosts.map((p) => (
                    <li key={p.slug}>
                      {p.slug === slug ? (
                        <span className="flex items-center gap-2 text-sm font-medium text-indigo-700 dark:text-indigo-300">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white dark:bg-indigo-500">
                            {p.seriesOrder}
                          </span>
                          {p.title}
                        </span>
                      ) : (
                        <Link
                          href={`/posts/${p.slug}`}
                          className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                            {p.seriesOrder}
                          </span>
                          {p.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* 正文 */}
            <ArticleContent html={post.contentHtml} />
          </article>

          {/* 侧栏目录：只在宽屏显示，sticky 吸顶 */}
          <aside className="hidden w-56 shrink-0 xl:block">
            <div className="sticky top-24">
              <TableOfContents html={post.contentHtml} />
            </div>
          </aside>

        </div>
      </div>
    </>
  );
}
