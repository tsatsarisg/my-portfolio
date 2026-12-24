import { expect, test } from '@playwright/test'

const SITE = 'https://tsatsarisg.github.io'

test.skip(({ browserName }) => browserName !== 'chromium', 'The markup is the same in every browser')

test('public pages have a canonical address, one h1 and their own title and description', async ({ page }) => {
  const seen = new Set<string>()
  for (const path of ['/', '/books']) {
    await page.goto(`.${path}`)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', SITE + path)
    await expect(page.locator('meta[name=robots]')).toHaveCount(0)
    await expect(page.locator('h1')).toHaveCount(1)
    seen.add(await page.title())
    seen.add((await page.locator('meta[name=description]').getAttribute('content')) ?? '')
  }
  expect(seen.size).toBe(4)
})

test('missing and empty pages stay out of search results', async ({ page }) => {
  for (const path of ['./missing', './writing']) {
    await page.goto(path)
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex')
  }
})

test('the sitemap lists only pages that can be indexed', async ({ request }) => {
  const xml = await (await request.get('./sitemap.xml')).text()
  expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)).toEqual([`${SITE}/`, `${SITE}/books`])
})

test('robots.txt points to the sitemap', async ({ request }) => {
  expect(await (await request.get('./robots.txt')).text()).toContain(`Sitemap: ${SITE}/sitemap.xml`)
})

test('the home page describes George to search engines', async ({ page }) => {
  await page.goto('./')
  const json = await page.locator('script[type="application/ld+json"]').textContent()
  expect(JSON.parse(json ?? '')).toMatchObject({
    '@graph': [{ '@type': 'WebSite' }, { '@type': 'ProfilePage' }, { '@type': 'Person', name: 'George Tsatsaris' }],
  })
})
