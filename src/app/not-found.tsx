import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-8xl font-bold text-gray-100 dark:text-gray-800">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
        页面不存在
      </h1>
      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
        你访问的页面已经消失，或者从来就不存在。
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          回到首页
        </Link>
        <Link
          href="/posts"
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          浏览文章
        </Link>
      </div>
    </div>
  );
}
