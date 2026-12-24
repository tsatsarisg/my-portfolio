import { getCollection } from 'astro:content'

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
export const SITE_URL = 'https://tsatsarisg.github.io/my-portfolio'

/** Published posts, newest first. Drafts are included only in local development. */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id))
}

export function readingMinutes(body = '') {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200))
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10)
}
