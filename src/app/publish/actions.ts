"use server";

import { revalidatePath } from "next/cache";
import matter from "gray-matter";
import {
  hasPostSlug,
  slugifyPostTitle,
  writeRuntimePost,
} from "@/lib/posts";

export interface PublishState {
  error?: string;
  success?: string;
  slug?: string;
}

const DEFAULT_PASSWORD = "mary-blog-publish";

function getPublishPassword(): string {
  return process.env.BLOG_PUBLISH_PASSWORD || DEFAULT_PASSWORD;
}

function sanitizeSlug(rawSlug: string): string {
  const cleaned = slugifyPostTitle(rawSlug);
  return cleaned || `post-${Date.now()}`;
}

function normalizeMarkdown(raw: string): string {
  return raw.replace(/\r\n/g, "\n").trim();
}

function ensureFrontmatter(markdown: string, preferredSlug?: string): { slug: string; content: string } {
  const normalized = normalizeMarkdown(markdown);
  const { data, content } = matter(normalized);

  const title = typeof data.title === "string" && data.title.trim()
    ? data.title.trim()
    : "未命名文章";
  const excerpt = typeof data.excerpt === "string" && data.excerpt.trim()
    ? data.excerpt.trim()
    : content
        .replace(/^#+\s+/gm, "")
        .replace(/```[\s\S]*?```/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 120);
  const date = typeof data.date === "string" && data.date.trim()
    ? data.date.trim()
    : new Date().toISOString();
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const slug = sanitizeSlug(preferredSlug || (typeof data.slug === "string" ? data.slug : title));

  const nextContent = matter.stringify(content.trim() ? content.trim() : "# 未命名文章", {
    ...data,
    title,
    date,
    excerpt,
    tags,
  });

  return { slug, content: nextContent };
}

export async function publishPost(
  _prevState: PublishState,
  formData: FormData
): Promise<PublishState> {
  const password = String(formData.get("password") || "");
  if (password !== getPublishPassword()) {
    return { error: "发布口令不正确。" };
  }

  const slugInput = String(formData.get("slug") || "").trim();
  const markdownInput = String(formData.get("markdown") || "");
  const uploadedFile = formData.get("file");

  let rawMarkdown = markdownInput;

  if (!rawMarkdown && uploadedFile instanceof File && uploadedFile.size > 0) {
    rawMarkdown = await uploadedFile.text();
  }

  if (!rawMarkdown.trim()) {
    return { error: "请上传 Markdown 文件，或在文本框中粘贴 Markdown 内容。" };
  }

  const { slug, content } = ensureFrontmatter(rawMarkdown, slugInput);

  if (!slug) {
    return { error: "无法生成文章 slug，请补充标题或自定义 slug。" };
  }

  if (hasPostSlug(slug) && !slugInput) {
    return { error: `slug "${slug}" 已存在。请手动填写一个新的 slug。` };
  }

  writeRuntimePost(slug, content);

  revalidatePath("/");
  revalidatePath("/posts");
  revalidatePath(`/posts/${slug}`);
  revalidatePath("/series");
  revalidatePath("/tags");

  return {
    success: `文章已发布：/posts/${slug}`,
    slug,
  };
}
