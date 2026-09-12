"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BooksHeader({ notebook = false }: { notebook?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <nav aria-label="Books navigation" className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href={notebook ? "/books" : "/#books"} className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
          <ArrowLeft className="h-4 w-4" />{notebook ? "All books" : "Back to portfolio"}
        </Link>
        <Button variant="outline" size="icon" aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Sun className="h-4 w-4 dark:hidden" /><Moon className="hidden h-4 w-4 dark:block" />
        </Button>
      </nav>
    </header>
  );
}
