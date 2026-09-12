import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NotebookPen } from "lucide-react";
import { books } from "@/data/data";
import { getBooksWithNotes } from "@/lib/book-notes";
import { SITE_URL, formatPostDate } from "@/lib/posts";
import { BookRating } from "@/components/book-rating";
import { BooksHeader } from "@/components/books-header";
import { MarkdownContent } from "@/components/markdown-content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

function findBook(slug: string) {
  const book = getBooksWithNotes().find((book) => book.slug === slug);
  if (!book) notFound();
  return book;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = findBook((await params).slug);
  const title = `${book.title} — Reading notes`;
  const description = `My reading notebook for ${book.title} by ${book.author}: takeaways, memorable passages, and ideas to revisit.`;
  const url = `${SITE_URL}/books/${book.slug}`;
  return {
    title, description, alternates: { canonical: url },
    ...(!book.notes || book.notes.draft ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url, type: "website", images: [`${SITE_URL}/og-image.png`] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og-image.png`] },
  };
}

export default async function BookNotebook({ params }: Props) {
  const book = findBook((await params).slug);
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <BooksHeader notebook />
      <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        <header className="mb-10 border-b border-gray-200 pb-10 dark:border-gray-800">
          <p className="mb-4 text-sm font-medium text-blue-600 dark:text-blue-400">Reading notebook · {book.category}</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{book.title}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">by {book.author}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <BookRating rating={book.rating} /><span aria-hidden="true">·</span><span>{book.pages} pages</span>
          </div>
          <p className="mt-6 leading-relaxed text-gray-600 dark:text-gray-300">{book.description}</p>
        </header>

        {book.notes ? (
          <section aria-labelledby="notes-heading">
            <div className="mb-8">
              <h2 id="notes-heading" className="text-2xl font-semibold">Notes &amp; things to remember</h2>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Updated <time dateTime={book.notes.updated}>{formatPostDate(book.notes.updated)}</time></p>
            </div>
            {book.notes.draft && <p className="mb-6 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">Draft preview — these notes are excluded from the published site.</p>}
            <MarkdownContent>{book.notes.content}</MarkdownContent>
          </section>
        ) : (
          <section className="rounded-xl border border-dashed border-gray-300 px-6 py-10 text-center dark:border-gray-700">
            <NotebookPen aria-hidden="true" className="mx-auto mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-semibold">No notes shared yet</h2>
            <p className="mt-3 leading-relaxed text-gray-500 dark:text-gray-400">A place for memorable passages, ideas to try, and thoughts to come back to.</p>
          </section>
        )}
        <footer className="mt-14 border-t border-gray-200 pt-8 dark:border-gray-800">
          <Link href="/books" className="text-blue-600 hover:underline dark:text-blue-400">← Back to the bookshelf</Link>
        </footer>
      </main>
    </div>
  );
}
