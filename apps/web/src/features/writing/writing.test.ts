import assert from 'node:assert/strict'
import { test } from 'node:test'

import { articleHtml } from './article-html.ts'
import { formatDate, isoDate, readingMinutes } from './format.ts'

test('site links and images get the base path once', () => {
  assert.equal(articleHtml('<a href="/books">', '/site'), '<a href="/site/books">')
  assert.equal(articleHtml('<img alt="" src="/a.png">', '/site'), '<img alt="" src="/site/a.png">')
  assert.equal(articleHtml('<a href="/site/books">', '/site'), '<a href="/site/books">')
})

test('external links, protocol-relative links and anchors stay as they are', () => {
  for (const html of ['<a href="https://example.com/">', '<a href="//example.com/">', '<a href="#top">']) {
    assert.equal(articleHtml(html, '/site'), html)
  }
})

test('tables scroll in a labelled region', () => {
  assert.match(articleHtml('<table></table>', ''), /^<div class="table-scroll" role="region".*<\/table><\/div>$/)
})

test('reading time rounds up and is never zero', () => {
  assert.equal(readingMinutes(), 1)
  assert.equal(readingMinutes('word '.repeat(201)), 2)
})

test('dates ignore the local time zone', () => {
  const date = new Date('2026-09-12T00:00:00Z')
  assert.equal(formatDate(date), '12 September 2026')
  assert.equal(isoDate(date), '2026-09-12')
})
