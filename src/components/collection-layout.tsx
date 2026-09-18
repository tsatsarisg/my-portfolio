import type { ReactNode } from "react";
import Link from "next/link";
import { CollectionHeader } from "./collection-header";

export function CollectionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio min-h-screen bg-background text-foreground">
      <CollectionHeader />
      <main id="main-content" className="mx-auto max-w-5xl px-6 pt-14 pb-16 sm:px-10 sm:pt-20">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Books</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">My reading in software design, architecture, and engineering practice.</p>
        {children}
      </main>
      <footer className="mx-auto max-w-5xl border-t px-6 py-8 text-sm sm:px-10">
        <Link className="quiet-link inline-flex min-h-11 items-center" href="/">← Back to portfolio</Link>
      </footer>
    </div>
  );
}
