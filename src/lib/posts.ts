import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

// TS 知识点：用 interface 定义数据的"形状"（类型）
// 每篇文章的元数据（文件头部的 frontmatter）
export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  series?: string;
  seriesOrder?: number;
  readingTime: number;
  wordCount: number;
}

// 完整文章 = 元数据 + HTML 正文内容
export interface Post extends PostMeta {
  contentHtml: string;
}

// posts 目录的绝对路径
const postsDirectory = path.join(process.cwd(), "posts");

function normalizeMathDelimiters(markdown: string): string {
  const fencedSegments = markdown.split(/(```[\s\S]*?```)/g);

  return fencedSegments
    .map((segment) => {
      if (segment.startsWith("```")) return segment;

      return segment
        .replace(/\\\[((?:.|\n)*?)\\\]/g, (_, expr: string) => {
          const trimmed = expr.trim();
          return `$$\n${trimmed}\n$$`;
        })
        .replace(/\\\((.+?)\\\)/g, (_, expr: string) => `$${expr}$`);
    })
    .join("");
}

// 读取所有文章的元数据，按日期降序排列
export function getAllPosts(): PostMeta[] {
  const fileNames = fs.readdirSync(postsDirectory);

  // TS 知识点：map 返回值的类型会被自动推断
  const allPosts = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");

      // gray-matter 解析 frontmatter（文件顶部的 --- 块）
      const { data, content } = matter(fileContents);

      const cjkChars = (content.match(/[\u4e00-\u9fff]/g) ?? []).length;
      const words = content.replace(/[\u4e00-\u9fff]/g, "").split(/\s+/).filter(Boolean).length;
      const wordCount = cjkChars + words;
      const readingTime = Math.max(1, Math.round(cjkChars / 300 + words / 200));

      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        excerpt: data.excerpt as string,
        tags: (data.tags as string[]) ?? [],
        coverImage: data.coverImage as string | undefined,
        series: data.series as string | undefined,
        seriesOrder: data.seriesOrder as number | undefined,
        readingTime,
        wordCount,
      };
    });

  // 按日期降序排序（最新的在前面）
  return allPosts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

// 根据 slug 读取单篇文章（包含 HTML 内容）
export async function getPostBySlug(slug: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);
  const normalizedContent = normalizeMathDelimiters(content);

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeKatex)
    .use(rehypeShiki, {
      themes: { light: "github-dark", dark: "github-dark" },
      addLanguageClass: true,
    })
    .use(rehypeStringify)
    .process(normalizedContent);

  const contentHtml = processedContent.toString();

  const cjkChars = (content.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = content.replace(/[\u4e00-\u9fff]/g, "").split(/\s+/).filter(Boolean).length;
  const wordCount = cjkChars + words;
  const readingTime = Math.max(1, Math.round(cjkChars / 300 + words / 200));

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string,
    tags: (data.tags as string[]) ?? [],
    coverImage: data.coverImage as string | undefined,
    series: data.series as string | undefined,
    seriesOrder: data.seriesOrder as number | undefined,
    readingTime,
    wordCount,
    contentHtml,
  };
}

// 获取所有文章的 slug 列表（用于生成静态路由）
export function getAllSlugs(): string[] {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

// 获取所有出现过的标签
export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set(posts.flatMap((post) => post.tags));
  return Array.from(tagSet).sort();
}

// 获取所有系列名称
export function getAllSeries(): string[] {
  const posts = getAllPosts();
  const seriesSet = new Set(
    posts.flatMap((post) => (post.series ? [post.series] : []))
  );
  return Array.from(seriesSet).sort();
}

// 获取某个系列的所有文章（按 seriesOrder 排序）
export function getPostsBySeries(series: string): PostMeta[] {
  return getAllPosts()
    .filter((post) => post.series === series)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}

// 获取相邻文章（按日期排序，prev = 更旧，next = 更新）
export function getAdjacentPosts(slug: string): { prev: PostMeta | null; next: PostMeta | null } {
  const posts = getAllPosts(); // 已按日期降序
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    next: posts[index - 1] ?? null, // 更新的文章
    prev: posts[index + 1] ?? null, // 更旧的文章
  };
}
