"use client";

import { useEffect, useRef } from "react";

function detectLanguage(pre: HTMLPreElement): string {
  const code = pre.querySelector("code");
  const langClass = Array.from(code?.classList ?? []).find((c) =>
    c.startsWith("language-")
  );
  if (langClass) return langClass.replace("language-", "");

  const dataLang =
    pre.getAttribute("data-language") ??
    code?.getAttribute("data-language");
  if (dataLang) return dataLang;

  const preClass = Array.from(pre.classList).find((c) =>
    c.startsWith("language-")
  );
  if (preClass) return preClass.replace("language-", "");
  return "";
}

const LANG_LABELS: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TypeScript",
  js: "JavaScript",
  jsx: "JavaScript",
  json: "JSON",
  bash: "Terminal",
  sh: "Terminal",
  shell: "Terminal",
  css: "CSS",
  html: "HTML",
  py: "Python",
  python: "Python",
  md: "Markdown",
  yaml: "YAML",
  yml: "YAML",
  sql: "SQL",
};

export default function ArticleContent({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const preBlocks = container.querySelectorAll("pre");
    const wrappers: HTMLDivElement[] = [];

    preBlocks.forEach((pre) => {
      if (pre.parentElement?.classList.contains("code-block")) return;

      const lang = detectLanguage(pre);
      const displayLang = LANG_LABELS[lang] ?? lang;

      // 外层容器
      const wrapper = document.createElement("div");
      wrapper.className = "code-block my-5 overflow-hidden rounded-xl border border-gray-800 bg-[#0d1117]";
      wrappers.push(wrapper);

      // 顶栏
      const header = document.createElement("div");
      header.className =
        "flex items-center justify-between border-b border-gray-700/50 bg-[#161b22] px-4 py-2";

      // 左侧：三个圆点 + 语言标签
      const leftSide = document.createElement("div");
      leftSide.className = "flex items-center gap-3";

      const dots = document.createElement("div");
      dots.className = "flex items-center gap-1.5";
      dots.innerHTML = `
        <span class="h-3 w-3 rounded-full bg-[#ff5f57]"></span>
        <span class="h-3 w-3 rounded-full bg-[#febc2e]"></span>
        <span class="h-3 w-3 rounded-full bg-[#28c840]"></span>
      `;

      const langTag = document.createElement("span");
      langTag.className = "text-xs font-medium text-gray-400";
      langTag.textContent = displayLang;

      leftSide.appendChild(dots);
      leftSide.appendChild(langTag);

      // 右侧：复制按钮
      const button = document.createElement("button");
      button.innerHTML = `<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"/></svg>`;
      button.className =
        "flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-gray-400 transition-colors hover:bg-gray-700 hover:text-gray-200";

      button.addEventListener("click", async () => {
        const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        await navigator.clipboard.writeText(code);
        button.innerHTML = `<svg class="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>`;
        setTimeout(() => {
          button.innerHTML = `<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"/></svg>`;
        }, 2000);
      });

      header.appendChild(leftSide);
      header.appendChild(button);

      // 移除 pre 自带的样式
      pre.style.cssText = "margin:0;border:none;border-radius:0;background:transparent !important;";

      pre.parentNode?.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);
    });

    return () => {
      wrappers.forEach((wrapper) => {
        const pre = wrapper.querySelector("pre");
        if (pre) wrapper.parentNode?.insertBefore(pre, wrapper);
        wrapper.remove();
      });
    };
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
