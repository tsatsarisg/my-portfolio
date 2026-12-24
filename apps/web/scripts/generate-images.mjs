// Draws the PNG icons and the social image from public/favicon.svg, the one place the logo is defined.
import { readFileSync } from 'node:fs'

import sharp from 'sharp'

// Colours from the dark theme in src/shared/styles/tokens.css
const PAGE = '#111112'
const INK = '#f5f5f7'
const MUTED = '#b0b0b5'

const logo = readFileSync('public/favicon.svg', 'utf8')
const mark = logo.match(/<path[^>]*>/)[0]

const drawIcon = (svg, size, file) =>
  sharp(Buffer.from(svg), { density: (72 * size) / 32 })
    .resize(size, size)
    .png()
    .toFile(`public/${file}`)

await drawIcon(logo, 96, 'favicon.png')
// iOS masks the corners itself, so the touch icon is a full-bleed square.
await drawIcon(logo.replace(' rx="8"', ''), 180, 'apple-touch-icon.png')

const social = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect width="1200" height="630" fill="${PAGE}"/>
  <svg x="90" y="84" width="84" height="84" viewBox="6.3 6 20.7 20.7">${mark}</svg>
  <g font-size="76" font-weight="700" letter-spacing="-0.5" fill="${INK}">
    <text x="90" y="300">Software engineer, from</text>
    <text x="90" y="386">system design to production.</text>
  </g>
  <text x="90" y="500" font-size="34" font-weight="600" fill="${INK}">George Tsatsaris</text>
  <text x="90" y="546" font-size="28" fill="${MUTED}">Athens, Greece</text>
</svg>`
await sharp(Buffer.from(social)).png().toFile('public/og-image.png')
