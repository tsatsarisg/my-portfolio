import assert from 'node:assert/strict'
import { test } from 'node:test'

import { sitemapXml } from './sitemap.ts'
import { blogPosting, scriptJson } from './structured-data.ts'

test('structured data cannot close its script element', () => {
  const json = scriptJson({ name: '</script>' })
  assert.ok(!json.includes('<'))
  assert.deepEqual(JSON.parse(json), { name: '</script>' })
})

test('an article names the same author as the profile page', () => {
  const author = { name: 'A', url: 'https://example.com/' }
  const article = blogPosting({
    title: 'T',
    description: 'D',
    published: '2026-01-01',
    url: 'https://example.com/t',
    author,
  })
  assert.equal(article.author['@id'], 'https://example.com/#person')
})

test('the sitemap gives a date only when there is one', () => {
  const xml = sitemapXml([
    { url: 'https://example.com/' },
    { url: 'https://example.com/a', lastModified: '2026-01-01' },
  ])
  assert.match(xml, /<url><loc>https:\/\/example\.com\/<\/loc><\/url>/)
  assert.match(xml, /<lastmod>2026-01-01<\/lastmod>/)
})
