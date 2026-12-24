import { defineConfig } from '@playwright/test'

const PORT = 4319
const ci = process.env['CI'] !== undefined

/** WebKit is Safari's engine. These sizes cover the devices the site is designed for first. */
const apple = (width: number, height: number, touch = true) => ({
  browserName: 'webkit' as const,
  viewport: { width, height },
  hasTouch: touch,
  isMobile: touch,
})

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}/my-portfolio/`, trace: 'retain-on-failure' },
  // Tests run against the built site, so build it first.
  // --ignore-lock keeps Astro in the foreground, where Playwright can stop it.
  webServer: { command: `pnpm preview --port ${PORT} --ignore-lock`, url: `http://localhost:${PORT}/my-portfolio/` },
  projects: [
    { name: 'iPhone SE', use: apple(375, 667) },
    { name: 'iPhone', use: apple(402, 874) },
    { name: 'iPhone landscape', use: apple(874, 402) },
    { name: 'iPad', use: apple(834, 1194) },
    { name: 'iPad landscape', use: apple(1194, 834) },
    { name: 'MacBook', use: apple(1440, 900, false) },
    { name: 'Chrome', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
  ],
})
