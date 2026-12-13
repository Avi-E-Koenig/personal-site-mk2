// Text-line tops/bottoms inside an x-range, reference vs build, from a figma-diff -cmp.png.
// Usage: node scripts/figma-rows.mjs <cmp-png> <x0> <x1> [y0] [y1] [threshold=170]
//   e.g. node scripts/figma-rows.mjs .shots/diff/home-1440-light-cmp.png 120 700 0 1200
// Prints the row runs with bright (text-on-dark) or, with a negative threshold, dark pixels, so
// vertical offsets between reference and build are exact. Page width comes from the image (3w + 20).
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'

const [file, x0, x1, y0 = 0, y1 = 99999, th = 170] = process.argv.slice(2)
if (!file || x1 === undefined)
  throw new Error('usage: figma-rows.mjs <cmp-png> <x0> <x1> [y0] [y1] [threshold]')
const browser = await chromium.launch()
const page = await browser.newPage()
const out = await page.evaluate(
  async ([src, x0, x1, y0, y1, th]) => {
    const img = new Image()
    img.src = `data:image/png;base64,${src}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.naturalWidth
    c.height = img.naturalHeight
    const x = c.getContext('2d')
    x.drawImage(img, 0, 0)
    const w = (c.width - 20) / 3
    const hit = (r, g, b) => (th >= 0 ? Math.min(r, g, b) > th : Math.max(r, g, b) < -th)
    const runs = (offset) => {
      const W = x1 - x0
      const d = x.getImageData(offset + x0, 0, W, c.height).data
      const found = []
      let start = -1
      for (let y = y0; y < Math.min(y1, c.height); y++) {
        let any = false
        for (let i = 0; i < W && !any; i++) {
          const k = (y * W + i) * 4
          any = hit(d[k], d[k + 1], d[k + 2])
        }
        if (any && start < 0) start = y
        if (!any && start >= 0) {
          if (y - start > 1) found.push(`${start}-${y}`)
          start = -1
        }
      }
      return found
    }
    return { reference: runs(0), build: runs(w + 10) }
  },
  [readFileSync(file).toString('base64'), +x0, +x1, +y0, +y1, +th],
)
console.log('reference', out.reference.join(' '))
console.log('build    ', out.build.join(' '))
await browser.close()
