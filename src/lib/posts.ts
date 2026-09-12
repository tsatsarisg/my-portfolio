import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const SITE_URL = "https://tsatsarisg.github.io/my-portfolio";
const postsDirectory = path.join(process.cwd(), "content/posts");

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
  readingMinutes: number;
  content: string;
};

export function getPosts(includeDrafts = process.env.NODE_ENV === "development"): Post[] {
  return fs.readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file): Post => {
      const slug = file.slice(0, -3);
      const { data, content } = matter(fs.readFileSync(path.join(postsDirectory, file), "utf8"));
      const fail = (message: string): never => {
        throw new Error(`content/posts/${file}: ${message}`);
      };

      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail("use a lowercase, hyphen-separated filename");
      for (const field of ["title", "description"] as const) {
        if (typeof data[field] !== "string" || !data[field].trim()) fail(`${field} must be a non-empty string`);
      }
      // YAML also parses unquoted dates into Date objects.
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
      if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)
        || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
        fail('date must be a valid date in "YYYY-MM-DD" format');
      }
      if (data.draft !== undefined && typeof data.draft !== "boolean") fail("draft must be true or false");

      return {
        slug, title: data.title.trim(), description: data.description.trim(), date,
        draft: data.draft === true,
        readingMinutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).filter(Boolean).length / 200)),
        content,
      };
    })
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(date));
}
