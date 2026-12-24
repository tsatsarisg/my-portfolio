import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = ['./', './books', './writing', './missing']

for (const path of PAGES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([])
    })
  }

  test(`${path} fits the screen, with controls big enough to tap`, async ({ page }) => {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)

    const heights = await page
      .locator('a:not(.skip-link, li h3 a), button')
      .evaluateAll((controls) => controls.map((control) => control.getBoundingClientRect().height))
    expect(heights.filter((height) => height > 0 && height < 44)).toEqual([])
  })
}

test('the pages work without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, ...(baseURL === undefined ? {} : { baseURL }) })
  const page = await context.newPage()
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'tsatsarisgiorgos@gmail.com' })).toBeVisible()
  await expect(page.getByRole('button')).toHaveCount(0)
  await context.close()
})

test('keyboard focus is never hidden behind the floating bars', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari tabs to links only when its setting is on')
  await page.setViewportSize({ width: 402, height: 874 })
  // Without smooth scrolling, each control is in its final place when it is measured.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  const controls = page.locator('main a, main button:visible')
  const total = await controls.count()
  const hidden: string[] = []
  await controls.last().focus()
  for (let index = 0; index < total; index += 1) {
    await page.waitForFunction(() => {
      const box = document.activeElement?.getBoundingClientRect()
      return box !== undefined && box.top >= 0 && box.bottom <= innerHeight
    })
    const covered = await page.evaluate(() => {
      const focused = document.querySelector('main :focus')
      if (focused === null) return null
      const { x, y, width, height } = focused.getBoundingClientRect()
      const top = document.elementFromPoint(x + width / 2, y + height / 2)
      return focused.contains(top) ? null : focused.textContent
    })
    if (covered !== null) hidden.push(covered)
    await page.keyboard.press('Shift+Tab')
  }
  expect(hidden).toEqual([])
})
