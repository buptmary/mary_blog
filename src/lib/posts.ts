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

export interface Post extends PostMeta {
  contentHtml: string;
}

const postsDirectory = path.join(process.cwd(), "posts");
const runtimePostsDirectory = path.join(process.cwd(), "runtime-posts");

interface ParsedPostFile {
  slug: string;
  content: string;
  meta: PostMeta;
}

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

function ensureRuntimePostsDirectory() {
  fs.mkdirSync(runtimePostsDirectory, { recursive: true });
}

function getSourceDirectories(): string[] {
  return [runtimePostsDirectory, postsDirectory];
}

function getMarkdownFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => path.join(directory, fileName));
}

function computeReadingStats(content: string) {
  const cjkChars = (content.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = content
    .replace(/[\u4e00-\u9fff]/g, "")
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    wordCount: cjkChars + words,
    readingTime: Math.max(1, Math.round(cjkChars / 300 + words / 200)),
  };
}

function parsePostFile(fullPath: string): ParsedPostFile {
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const slug = path.basename(fullPath, ".md");
  const { wordCount, readingTime } = computeReadingStats(content);

  return {
    slug,
    content,
    meta: {
      slug,
      title: data.title as string,
      date: data.date as string,
      excerpt: data.excerpt as string,
      tags: (data.tags as string[]) ?? [],
      coverImage: data.coverImage as string | undefined,
      series: data.series as string | undefined,
      seriesOrder: data.seriesOrder as number | undefined,
      wordCount,
      readingTime,
    },
  };
}

function getPostMap(): Map<string, ParsedPostFile> {
  const postMap = new Map<string, ParsedPostFile>();

  for (const directory of getSourceDirectories()) {
    for (const fullPath of getMarkdownFiles(directory)) {
      const parsed = parsePostFile(fullPath);
      if (!postMap.has(parsed.slug)) {
        postMap.set(parsed.slug, parsed);
      }
    }
  }

  return postMap;
}

function sortPostsByDate<T extends { date: string }>(posts: T[]): T[] {
  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getAllPosts(): PostMeta[] {
  return sortPostsByDate(Array.from(getPostMap().values()).map((post) => post.meta));
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const parsed = getPostMap().get(slug);
  if (!parsed) {
    throw new Error(`Post not found: ${slug}`);
  }

  const normalizedContent = normalizeMathDelimiters(parsed.content);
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

  return {
    ...parsed.meta,
    contentHtml: processedContent.toString(),
  };
}

export function getAllSlugs(): string[] {
  return Array.from(getPostMap().keys()).sort();
}

export function getAllTags(): string[] {
  const tagSet = new Set(getAllPosts().flatMap((post) => post.tags));
  return Array.from(tagSet).sort();
}

export function getAllSeries(): string[] {
  const seriesSet = new Set(
    getAllPosts().flatMap((post) => (post.series ? [post.series] : []))
  );
  return Array.from(seriesSet).sort();
}

export function getPostsBySeries(series: string): PostMeta[] {
  return getAllPosts()
    .filter((post) => post.series === series)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}

export function getAdjacentPosts(slug: string): { prev: PostMeta | null; next: PostMeta | null } {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    next: posts[index - 1] ?? null,
    prev: posts[index + 1] ?? null,
  };
}

export function slugifyPostTitle(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function hasPostSlug(slug: string): boolean {
  return getPostMap().has(slug);
}

export function writeRuntimePost(slug: string, content: string) {
  ensureRuntimePostsDirectory();
  fs.writeFileSync(path.join(runtimePostsDirectory, `${slug}.md`), content, "utf8");
}

export function getRuntimePostsDirectory(): string {
  ensureRuntimePostsDirectory();
  return runtimePostsDirectory;
}
