import Link from "next/link";
import { Nav } from "./Nav";
import { Experience } from "./sections/Experience";
import { Education } from "./sections/Education";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Writing } from "./sections/Writing";
import { getPosts } from "@/lib/posts";

export default function Portfolio() {
  const posts = getPosts(false).slice(0, 3);

  return (
    <div className="portfolio min-h-screen bg-background text-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-background focus:p-4">
        Skip to main content
      </a>
      <Nav hasWriting={posts.length > 0} />
      <main id="main-content" className="mx-auto max-w-5xl px-6 sm:px-10">
        <Hero />
        <Experience />
        <Education />
        <Projects />
        {posts.length > 0 && <Writing posts={posts} />}
        <section id="contact" className="border-t py-16 sm:py-20">
          <h2 className="section-title">Get in touch</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">For engineering roles, architecture discussions, or a conversation about your next project.</p>
          <a className="mt-6 inline-block break-all text-lg font-medium text-primary underline-offset-4 hover:underline" href="mailto:tsatsarisgiorgos@gmail.com">tsatsarisgiorgos@gmail.com</a>
          <div className="mt-5 flex gap-6 text-sm">
            <a className="quiet-link" href="https://github.com/tsatsarisg">GitHub</a>
            <a className="quiet-link" href="https://www.linkedin.com/in/tsatsarisg/">LinkedIn</a>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t px-6 py-8 text-sm text-muted-foreground sm:px-10">
        <p>© {new Date().getFullYear()} George Tsatsaris</p>
        <div className="flex gap-5"><Link className="quiet-link" href="/books">Reading</Link></div>
      </footer>
    </div>
  );
}
