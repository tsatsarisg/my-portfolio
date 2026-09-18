"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function CollectionHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="border-b">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:p-4">Skip to main content</a>
      <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3 sm:px-10">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight">George Tsatsaris</Link>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/books" aria-current="page" className="inline-flex min-h-11 items-center font-medium text-primary">Books</Link>
          <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} aria-label="Toggle colour theme" className="flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Sun aria-hidden="true" className="h-4 w-4 dark:hidden" /><Moon aria-hidden="true" className="hidden h-4 w-4 dark:block" />
          </button>
        </div>
      </nav>
    </header>
  );
}
