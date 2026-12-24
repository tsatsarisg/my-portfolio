import { expect, test } from '@playwright/test'

const TABS = ['Experience', 'Projects', 'Books', 'Contact']

test('the tabs match the home page sections, in order', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('navigation').getByRole('link')).toHaveText(TABS)
  await expect(page.locator('main section h2')).toHaveText(TABS)
})

test('a tapped tab shows its section and stays selected', async ({ page }) => {
  await page.goto('./')
  for (const name of TABS) {
    const tab = page.getByRole('navigation').getByRole('link', { name })
    await tab.click()
    await expect(page.getByRole('heading', { level: 2, name })).toBeInViewport()
    await expect(tab).toHaveAttribute('aria-current', 'location')
  }
})

test('the selected tab follows scrolling', async ({ page }) => {
  await page.goto('./')
  const current = page.getByRole('navigation').locator('[aria-current]')
  await expect(current).toHaveCount(0)
  await page.evaluate(() => {
    scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })
  })
  await expect(current).toHaveText('Contact')
})

test('a visitor can open the book list and return to another section', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: /See all \d+ books/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Books' })).toBeVisible()
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.getByRole('heading', { level: 2, name: 'Projects' })).toBeInViewport()
})

test('a chosen theme is kept on the next page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('./')
  await page.getByRole('button', { name: 'Switch between light and dark' }).click()
  await page.goto('./books')
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(242, 242, 243)')
})

test('copying the email address is confirmed', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Copy email' }).click()
  await expect(page.getByRole('status')).toHaveText(/copied|copy the email/)
})
