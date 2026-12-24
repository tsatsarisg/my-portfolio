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
  // Astro adds the hashes of its own scripts and styles, and writes the policy into each built page.
  security: {
    csp: {
      directives: ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"],
      // The tabs and highlighted code set custom properties in style attributes.
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  markdown: {
    shikiConfig: { themes: { light: 'min-light', dark: 'min-dark' }, defaultColor: false },
  },
  // Keeps the -webkit- prefix that backdrop-filter needs before Safari 18.
  vite: { build: { cssTarget: ['safari17.5', 'chrome123', 'firefox120'] } },
})
