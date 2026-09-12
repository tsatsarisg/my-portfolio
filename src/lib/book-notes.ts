import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { books, type Book } from "@/data/data";

export type BookNotes = {
  content: string;
  updated: string;
  draft: boolean;
};

export type BookWithNotes = Book & { notes: BookNotes | null };

export function getBooksWithNotes(includeDrafts = process.env.NODE_ENV === "development"): BookWithNotes[] {
  const directory = path.join(process.cwd(), "content/books");
  const notesBySlug = new Map<string, BookNotes>();

  if (fs.existsSync(directory)) {
    for (const file of fs.readdirSync(directory).filter((file) => file.endsWith(".md"))) {
      const slug = file.slice(0, -3);
      const fail = (message: string): never => {
        throw new Error(`content/books/${file}: ${message}`);
      };
      if (!books.some((book) => book.slug === slug)) fail("filename must match a book slug in src/data/data.ts");
      const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
      const updated = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : data.updated;
      if (typeof updated !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(updated)
        || !Number.isFinite(Date.parse(updated)) || new Date(updated).toISOString().slice(0, 10) !== updated) {
        fail('updated must be a valid date in "YYYY-MM-DD" format');
      }
      if (data.draft !== undefined && typeof data.draft !== "boolean") fail("draft must be true or false");
      if (!content.trim()) fail("add some notes or remove the empty file");
      // Filter before passing anything to the client, including searchable text.
      if (!includeDrafts && data.draft === true) continue;
      notesBySlug.set(slug, { content: content.trim(), updated, draft: data.draft === true });
    }
  }

  return books.map((book) => ({ ...book, notes: notesBySlug.get(book.slug) ?? null }));
}
