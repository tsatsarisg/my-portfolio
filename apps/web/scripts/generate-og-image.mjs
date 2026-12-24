import { writeFileSync } from 'node:fs'

import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630

// Colours from the dark theme in src/shared/styles/tokens.css
const BG = '#111112'
const PRIMARY = '#f5f5f7'
const TEXT = '#f5f5f7'
const MUTED = '#b0b0b5'

const svg = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${BG}"/>
  <text x="90" y="230" font-size="76" font-weight="700" letter-spacing="-3" fill="${TEXT}">Software engineer, from</text>
  <text x="90" y="318" font-size="76" font-weight="700" letter-spacing="-3" fill="${TEXT}">system design to production.</text>
  <text x="90" y="490" font-size="34" font-weight="600" fill="${PRIMARY}">George Tsatsaris</text>
  <text x="90" y="538" font-size="28" fill="${MUTED}">Athens, Greece</text>
</svg>`

const buf = await sharp(Buffer.from(svg)).png().toBuffer()
writeFileSync('public/og-image.png', buf)
console.log('Created public/og-image.png (%d KB)', Math.round(buf.length / 1024))

// iOS masks the corners itself, so the touch icon is a full-bleed square.
const icon = `
<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" fill="${BG}"/>
  <text x="90" y="119" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="82" fill="${PRIMARY}">GT</text>
</svg>`
await sharp(Buffer.from(icon)).png().toFile('public/apple-touch-icon.png')
