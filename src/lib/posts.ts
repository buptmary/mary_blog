import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

// TS 知识点：用 interface 定义数据的"形状"（类型）
// 每篇文章的元数据（文件头部的 frontmatter）
export interface PostMeta {
  slug: string;       // 文章的唯一标识，来自文件名
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  coverImage?: string; // ? 表示可选字段
  series?: string;     // 所属系列名称
  seriesOrder?: number; // 在系列中的顺序
}

// 完整文章 = 元数据 + HTML 正文内容
export interface Post extends PostMeta {
  contentHtml: string;
}

// posts 目录的绝对路径
const postsDirectory = path.join(process.cwd(), "posts");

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
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        excerpt: data.excerpt as string,
        tags: (data.tags as string[]) ?? [],
        coverImage: data.coverImage as string | undefined,
        series: data.series as string | undefined,
        seriesOrder: data.seriesOrder as number | undefined,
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

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
    })
    .use(rehypeStringify)
    .process(content);

  const contentHtml = processedContent.toString();

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string,
    tags: (data.tags as string[]) ?? [],
    coverImage: data.coverImage as string | undefined,
    series: data.series as string | undefined,
    seriesOrder: data.seriesOrder as number | undefined,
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
