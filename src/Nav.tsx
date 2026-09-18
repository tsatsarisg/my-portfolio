"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function Nav({ hasWriting = false }: { hasWriting?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3 sm:px-10">
        <a href="#home" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight">George Tsatsaris</a>
        <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} aria-label="Toggle colour theme" className="relative flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground sm:order-last">
          <Sun aria-hidden="true" className="h-4 w-4 dark:hidden" />
          <Moon aria-hidden="true" className="hidden h-4 w-4 dark:block" />
        </button>
        <div className="flex w-full items-center gap-5 text-sm sm:ml-auto sm:w-auto sm:gap-6">
          <a className="quiet-link inline-flex min-h-11 items-center" href="#experience">Experience</a>
          <a className="quiet-link inline-flex min-h-11 items-center" href="#projects">Work</a>
          {hasWriting && <a className="quiet-link inline-flex min-h-11 items-center" href="#writing">Writing</a>}
          <a className="quiet-link inline-flex min-h-11 items-center" href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}
