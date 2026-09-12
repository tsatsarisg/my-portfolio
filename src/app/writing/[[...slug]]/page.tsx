import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { getPosts, formatPostDate, SITE_URL } from "@/lib/posts";
import { PostList } from "@/components/post-list";
import { WritingHeader } from "@/components/writing-header";

type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  // Include the index so a static export works even before the first published post.
  return [{ slug: [] }, ...getPosts().map((post) => ({ slug: [post.slug] }))];
}

function findPost(slug: string[]) {
  const post = slug.length === 1 && getPosts().find((post) => post.slug === slug[0]);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = slug?.length ? findPost(slug) : undefined;
  const title = post?.title ?? "Writing";
  const description = post?.description ?? "Thoughts on software, things I’m learning, and everything in between.";
  const url = `${SITE_URL}/writing${post ? `/${post.slug}` : ""}`;
  return {
    title, description, alternates: { canonical: url },
    ...(post?.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title, description, url, type: post ? "article" : "website",
      ...(post ? { publishedTime: post.date, authors: ["George Tsatsaris"] } : {}),
      images: [`${SITE_URL}/og-image.png`],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og-image.png`] },
  };
}

export default async function WritingPage({ params }: Props) {
  const { slug } = await params;
  const post = slug?.length ? findPost(slug) : undefined;
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <WritingHeader article={Boolean(post)} />
      <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        {post ? (
          <article>
            {post.draft && <p className="mb-6 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">Draft preview — this article is excluded from production builds.</p>}
            <header className="mb-10 border-b border-gray-200 pb-10 dark:border-gray-800">
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400"><time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read</p>
              <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-gray-600 dark:text-gray-300">{post.description}</p>
              <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">George Tsatsaris</p>
            </header>
            <MarkdownContent>{post.content}</MarkdownContent>
            <footer className="mt-14 border-t border-gray-200 pt-8 dark:border-gray-800">
              <Link href="/writing" className="text-blue-600 hover:underline dark:text-blue-400">← All writing</Link>
            </footer>
          </article>
        ) : (
          <>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Writing</h1>
            <p className="mt-5 mb-14 text-lg leading-relaxed text-gray-600 dark:text-gray-300">Thoughts on software, things I’m learning, and everything in between.</p>
            <h2 className="sr-only">Articles</h2>
            <PostList posts={getPosts()} />
          </>
        )}
      </main>
    </div>
  );
}
