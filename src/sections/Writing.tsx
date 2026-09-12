import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/posts";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-20 bg-white px-6 py-16 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-3 text-center text-3xl font-bold text-gray-900 dark:text-white">Writing</h2>
        <p className="mb-12 text-center text-gray-600 dark:text-gray-300">Thoughts on software, things I’m learning, and everything in between.</p>
        <PostList posts={getPosts().slice(0, 3)} />
        <div className="mt-8 text-center">
          <Button variant="outline" asChild>
            <Link href="/writing">All writing <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
