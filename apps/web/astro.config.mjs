import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://tsatsarisg.github.io',
  base: '/my-portfolio',
  // Writes books.html rather than books/index.html, so addresses have no trailing slash.
  build: { format: 'file' },
  // Pages load on hover or press, before the tap finishes.
  prefetch: { prefetchAll: true },
  // Component styles add no specificity, so a rule is as strong as it looks.
  scopedStyleStrategy: 'where',
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: { themes: { light: 'min-light', dark: 'min-dark' }, defaultColor: false },
  },
  // Keeps the -webkit- prefix that backdrop-filter needs before Safari 18.
  vite: { build: { cssTarget: ['safari17.5', 'chrome123', 'firefox120'] } },
})
