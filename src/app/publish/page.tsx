import type { Metadata } from "next";
import PublishForm from "./PublishForm";

export const metadata: Metadata = {
  title: "发布文章",
  description: "上传或粘贴 Markdown，直接发布到博客",
};

export default function PublishPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <div className="mb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-500">
          Runtime Publish
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          发布 Markdown 文章
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400">
          这里上传的文章会写入服务器上的 <code>runtime-posts/</code> 目录，并立即刷新站点列表和文章页。
          这条路径适合你后续自己发布 Markdown，不需要再改代码或重新部署。
        </p>
      </div>

      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <PublishForm />
      </div>
    </div>
  );
}
