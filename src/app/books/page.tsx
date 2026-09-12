import type { Metadata } from "next";
import BooksPage from "./_components/books-page";
import { getBooksWithNotes } from "@/lib/book-notes";
import { SITE_URL } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Books",
  description:
    "My bookshelf and public reading notebook: memorable passages, personal takeaways, and ideas to revisit.",
  alternates: { canonical: `${SITE_URL}/books` },
  openGraph: {
    title: "Books & reading notes",
    description: "My bookshelf and public reading notebook: memorable passages, personal takeaways, and ideas to revisit.",
    url: `${SITE_URL}/books`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Books & reading notes",
    description: "My bookshelf and public reading notebook: memorable passages, personal takeaways, and ideas to revisit.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function BooksRoute() {
  return <BooksPage books={getBooksWithNotes()} />;
}
