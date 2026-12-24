import { expect, test } from '@playwright/test'

for (const path of ['./', './books', './writing', './missing']) {
  test(`${path} follows its content security policy, which blocks injected scripts`, async ({ page }) => {
    await page.addInitScript(() => {
      addEventListener('securitypolicyviolation', ({ effectiveDirective }) => {
        document.documentElement.dataset['blocked'] = effectiveDirective
      })
    })
    await page.goto(path)
    await page.getByRole('button', { name: 'Switch between light and dark' }).click()
    const root = page.locator('html')
    await expect(root).toHaveAttribute('data-theme')
    await expect(root).not.toHaveAttribute('data-blocked')

    await page.evaluate(() => {
      const script = document.createElement('script')
      script.textContent = 'document.documentElement.dataset.injected = "true"'
      document.body.append(script)
    })
    await expect(root).toHaveAttribute('data-blocked', 'script-src-elem')
    await expect(root).not.toHaveAttribute('data-injected')
  })
}
