import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "关于",
  description: "关于我和这个博客",
};

interface Skill {
  name: string;
  level: "学习中" | "熟悉" | "掌握";
}

const agentSkills: Skill[] = [
  { name: "Agent 开发", level: "掌握" },
  { name: "LLM 应用", level: "掌握" },
  { name: "Python", level: "掌握" },
  { name: "TypeScript", level: "学习中" },
  { name: "Next.js", level: "学习中" },
  { name: "React", level: "学习中" },
];

const levelColors: Record<Skill["level"], string> = {
  学习中: "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  熟悉: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  掌握: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-12 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
        <div className="flex-shrink-0">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-4xl text-white shadow-lg">
            M
          </div>
        </div>
        <div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
            Hi，我是 Mary 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Agent 开发工程师。正在 vibe coding 浪潮里探索全栈开发，用这个博客记录技术成长。
          </p>
        </div>
      </div>

      {/* 关于博客 */}
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          为什么写这个博客
        </h2>
        <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-700 space-y-3">
          <p className="leading-7 text-gray-600 dark:text-gray-400">
            本职是 <strong className="text-gray-900 dark:text-white">Agent 开发</strong>，最近想读 OpenClaw 的源码，发现是 TypeScript 写的——于是开始学 TS。学着学着，干脆用 Next.js 搭了这个博客来实践。
          </p>
          <p className="leading-7 text-gray-600 dark:text-gray-400">
            vibe coding 正在把开发模式从"前端/后端/算法分工"推向"全栈工程师"。与其等着被推着走，不如主动补课。
          </p>
          <p className="leading-7 text-gray-600 dark:text-gray-400">
            博客内容以 <strong className="text-gray-900 dark:text-white">Agent 开发</strong>为主，顺带记录补全前端知识的过程。
          </p>
        </div>
      </section>

      {/* 技术栈 */}
      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          技术栈
        </h2>
        <div className="flex flex-wrap gap-3">
          {agentSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 dark:border-gray-700"
            >
              <span className="text-gray-800 dark:text-gray-200">{skill.name}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${levelColors[skill.level]}`}>
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 博客技术栈 */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          这个博客用到的技术
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { name: "Next.js 15", desc: "React 框架" },
            { name: "TypeScript", desc: "类型安全" },
            { name: "Tailwind CSS", desc: "样式" },
            { name: "gray-matter", desc: "解析 frontmatter" },
            { name: "remark", desc: "Markdown → HTML" },
            { name: "Vercel", desc: "部署" },
          ].map((tech) => (
            <div
              key={tech.name}
              className="rounded-lg border border-gray-200 p-3 dark:border-gray-700"
            >
              <div className="font-medium text-gray-900 dark:text-white">{tech.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{tech.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 text-center">
        <Link
          href="/posts"
          className="inline-flex rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          阅读我的文章 →
        </Link>
      </div>
    </div>
  );
}
