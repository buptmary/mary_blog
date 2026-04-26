"use client";

import { useActionState } from "react";
import { publishPost, type PublishState } from "./actions";

const initialState: PublishState = {};

export default function PublishForm() {
  const [state, formAction, pending] = useActionState(publishPost, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">发布口令</span>
          <input
            type="password"
            name="password"
            required
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            placeholder="输入发布口令"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">自定义 slug（可选）</span>
          <input
            type="text"
            name="slug"
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            placeholder="例如：my-new-post"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">上传 Markdown 文件</span>
          <input
            type="file"
            name="file"
            accept=".md,text/markdown"
            className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-4 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-300"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">或直接粘贴 Markdown</span>
          <textarea
            name="markdown"
            rows={16}
            className="rounded-2xl border border-gray-200 bg-white px-4 py-3 font-mono text-sm text-gray-900 outline-none transition focus:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            placeholder={"---\ntitle: \"文章标题\"\ndate: \"2026-04-26T23:00:00\"\nexcerpt: \"一段摘要\"\ntags: [\"随笔\"]\n---\n\n# 正文"}
          />
        </label>
      </div>

      {state.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          {state.error}
        </div>
      )}

      {state.success && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
          {state.success}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "发布中..." : "发布文章"}
      </button>
    </form>
  );
}
