import assert from 'node:assert/strict'
import { test } from 'node:test'

import { articleHtml } from './article-html.ts'
import { formatDate, isoDate, readingMinutes } from './format.ts'

test('tables scroll in a labelled region', () => {
  assert.match(articleHtml('<table></table>'), /^<div class="table-scroll" role="region".*<\/table><\/div>$/)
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
