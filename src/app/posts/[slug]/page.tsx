import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";

// TS 知识点：Next.js 动态路由页面的 Props 类型
// params 是 Promise，需要 await 才能拿到值（Next.js 15+）
interface PageProps {
  params: Promise<{ slug: string }>;
}

// 静态生成：告诉 Next.js 构建时要预生成哪些页面
// 这样每篇文章都会提前生成为静态 HTML，访问速度极快
export async function generateStaticParams() {
  const slugs = getAllSlugs();
  // 返回格式：[{ slug: "hello-world" }, { slug: "typescript-basics" }, ...]
  return slugs.map((slug) => ({ slug }));
}

// 动态生成 SEO 元数据
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: post.title,
      description: post.excerpt,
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
    // 文章不存在时，触发 404 页面
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {/* 返回按钮 */}
      <Link
        href="/posts"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
      >
        ← 返回文章列表
      </Link>

      {/* 文章头部信息 */}
      <header className="mb-8">
        {/* 标签 */}
        {post.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        <h1 className="mb-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white">
          {post.title}
        </h1>

        <time
          dateTime={post.date}
          className="text-sm text-gray-400 dark:text-gray-500"
        >
          {formatDate(post.date)}
        </time>
      </header>

      {/* 分割线 */}
      <hr className="mb-8 border-gray-200 dark:border-gray-700" />

      {/* 文章正文：dangerouslySetInnerHTML 渲染 HTML 字符串 */}
      {/* 注意：只在内容来源可信时这样做（这里是自己的 Markdown 文件） */}
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </div>
  );
}
