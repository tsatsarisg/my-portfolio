import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type Post } from "@/lib/posts";

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return (
    <p className="rounded-xl border border-dashed border-gray-300 px-6 py-10 text-center text-gray-500 dark:border-gray-700 dark:text-gray-400">
      No articles yet. Check back soon.
    </p>
  );

  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-800">
      {posts.map((post) => (
        <li key={post.slug} className="py-7 first:pt-0">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">Draft</span>}
          </div>
          <h3 className="mb-2 text-xl font-semibold tracking-tight">
            <Link href={`/writing/${post.slug}`} className="group inline-flex items-start gap-2 rounded text-gray-900 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-white dark:hover:text-blue-400">
              {post.title}
              <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
            </Link>
          </h3>
          <p className="leading-relaxed text-gray-600 dark:text-gray-300">{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
