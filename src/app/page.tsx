// 导入 Link 组件: 页面跳转组件
import Link from "next/link";

// 导入 PostCard 组件: 文章卡片组件
// @ 是 src/ 目录的别名（在 tsconfig.json 里配置的）
// 等价于 import PostCard from "../../components/PostCard"
// PostCard 是一个自己定义的文章卡片组件，在 components 目录下
import PostCard from "@/components/PostCard";

// 导入 getAllPosts 函数: 获取所有文章
// 从 src/lib/posts.ts 里导入 getAllPosts 这个函数
// 注意这里用的是 { } 花括号，和前两行不一样
import { getAllPosts } from "@/lib/posts";

// 这是一个 Server Component（默认）
// 可以直接调用 Node.js API（fs、path），不需要 useEffect
export default function HomePage() {
  // 直接在组件里调用读取文件的函数——这在 Server Component 里完全合法
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 6); // 首页只显示最新 6 篇

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {/* Hero 区域 */}
      <section className="mb-16 text-center">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-3xl text-white shadow-lg">
          M
        </div>
        <h1 className="mb-3 text-4xl font-bold text-gray-900 dark:text-white">
          Mary&apos;s Blog
        </h1>
        <p className="mx-auto max-w-md text-lg text-gray-600 dark:text-gray-400">
          Agent 开发工程师，在 vibe coding 时代补全前端技能。主写 Agent 开发，顺带记录 TS / Next.js 的学习过程。
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/posts"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            阅读文章
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            关于我
          </Link>
        </div>
      </section>

      {/* 最新文章 */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            最新文章
          </h2>
          {allPosts.length > 6 && (
            <Link
              href="/posts"
              className="text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
              查看全部 →
            </Link>
          )}
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">暂无文章</p>
        ) : (
          <div className="grid gap-4">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
