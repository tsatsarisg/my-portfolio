import Link from "next/link";
import { PostList } from "@/components/post-list";
import type { Post } from "@/lib/posts";

export function Writing({ posts }: { posts: Post[] }) {
  return (
    <section id="writing" className="border-t py-16 sm:py-20">
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h2 className="section-title">Writing</h2>
        <Link className="quiet-link text-sm" href="/writing">All writing →</Link>
      </div>
      <PostList posts={posts} />
    </section>
  );
}
