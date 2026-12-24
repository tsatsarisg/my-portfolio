import assert from 'node:assert/strict'
import { test } from 'node:test'

import { sectionInView } from './section-in-view.ts'

test('nothing is selected above the first section', () => {
  assert.equal(sectionInView([700, 1500], 1000, false), -1)
})

test('the last section past the reading line is selected', () => {
  assert.equal(sectionInView([-900, 399, 1200], 1000, false), 1)
})

test('the end of the page selects the last section', () => {
  assert.equal(sectionInView([-900, 100, 800], 1000, true), 2)
})
