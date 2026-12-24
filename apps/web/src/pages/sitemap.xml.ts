import type { APIRoute } from 'astro'

import { sitemapXml } from '@/features/seo/sitemap'
import { isoDate } from '@/features/writing/format'
import { getPosts } from '@/features/writing/posts'
import { publicUrl } from '@/shared/site'

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter((post) => !post.data.draft)
  const pages = posts.length > 0 ? ['/', '/books', '/writing'] : ['/', '/books']
  const xml = sitemapXml([
    ...pages.map((path) => ({ url: publicUrl(path) })),
    ...posts.map((post) => ({ url: publicUrl(`/writing/${post.id}`), lastModified: isoDate(post.data.date) })),
  ])
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
