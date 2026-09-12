import type { MetadataRoute } from "next";
import { getPosts, SITE_URL } from "@/lib/posts";
import { getBooksWithNotes } from "@/lib/book-notes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/books", "/courses", "/writing"].map((route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...getPosts(false).map((post) => ({
      url: `${SITE_URL}/writing/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getBooksWithNotes(false).filter((book) => book.notes).map((book) => ({
      url: `${SITE_URL}/books/${book.slug}`,
      lastModified: book.notes!.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
