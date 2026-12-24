import type { APIRoute } from 'astro'

import { getPosts, isoDate, SITE_URL } from '@/lib/site'

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter((post) => !post.data.draft)
  const urls = [
    ...['', '/books', '/writing'].map((path) => `<url><loc>${SITE_URL}${path}</loc></url>`),
    ...posts.map(
      (post) => `<url><loc>${SITE_URL}/writing/${post.id}</loc><lastmod>${isoDate(post.data.date)}</lastmod></url>`,
    ),
  ]
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
