interface SitemapEntry {
  url: string
  lastModified?: string
}

export function sitemapXml(entries: SitemapEntry[]) {
  const urls = entries.map(({ url, lastModified }) => {
    const lastmod = lastModified === undefined ? '' : `<lastmod>${lastModified}</lastmod>`
    return `<url><loc>${url}</loc>${lastmod}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}
