import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getAllPosts, getAllTags } from "@/lib/posts";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({ tag: encodeURIComponent(tag) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  return {
    title: `标签: ${decodedTag}`,
    description: `所有带有 "${decodedTag}" 标签的文章`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);

  const allTags = getAllTags();
  if (!allTags.includes(decodedTag)) {
    notFound();
  }

  const posts = getAllPosts().filter((post) => post.tags.includes(decodedTag));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/tags"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
      >
        ← 所有标签
      </Link>

      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        标签: {decodedTag}
      </h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">
        共 {posts.length} 篇文章
      </p>

      <div className="grid gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
