import type { Metadata } from "next";
import BooksPage from "./_components/books-page";
import { books } from "@/data/data";
import { SITE_URL } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books I’ve read on software engineering, architecture, and more.",
  alternates: { canonical: `${SITE_URL}/books` },
  openGraph: {
    title: "Books",
    description: "Books I’ve read on software engineering, architecture, and more.",
    url: `${SITE_URL}/books`,
    images: [`${SITE_URL}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Books",
    description: "Books I’ve read on software engineering, architecture, and more.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function BooksRoute() {
  return <BooksPage books={books} />;
}
