// Pixel diff of the build against the design (build brief, Guidelines E4).
// Usage: node scripts/figma-diff.mjs <build-base-url> [--ref=prototype|<frames-dir>]
//          [--pages=home,case-study] [--widths=375,768,1024,1440] [--themes=light,dark]
//   --ref=prototype (default): the reference is the HTML prototype in
//     design-research/mockups/direction-h-en, served locally and shot at the same width and theme.
//   --ref=<frames-dir>: Figma frames saved as <page>-<width>[-dark].png (get_screenshot with
//     maxDimension = frame width, so 1:1). Keep frames out of git (.frames/ is ignored).
// Both sides are full-page shots at width×900. Writes .shots/diff/<page>-<width>-<theme>-cmp.png
// (reference | build | difference; yellow = changed) and prints the % of pixels whose largest
// channel differs by more than 60, plus the page-height difference.
// Font rendering differs between Figma and the browser and can't be fixed; differences between the
// prototype and its Figma import aren't build bugs. Exact text offsets: scripts/figma-rows.mjs.
import { chromium } from '@playwright/test'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { serve } from './serve.mjs'
import { newThemedPage, settle } from './theme.mjs'

// Same page in both places. Update the build route if phase 4 settles on another case-study URL.
const routes = {
  home: { build: '/', prototype: '/index.html' },
  'case-study': { build: '/case-studies/cutting-optimization', prototype: '/case-study.html' },
}

const args = process.argv.slice(2)
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const buildUrl = args.find((a) => !a.startsWith('--'))?.replace(/\/$/, '')
if (!buildUrl)
  throw new Error('usage: figma-diff.mjs <build-base-url> [--ref=prototype|<frames-dir>] ...')
const ref = option('ref') ?? 'prototype'
const pages = (option('pages') ?? Object.keys(routes).join(',')).split(',')
const widths = (option('widths') ?? '375,768,1024,1440').split(',').map(Number)
const themes = (option('themes') ?? 'light,dark').split(',')
const outDir = path.resolve(import.meta.dirname, '..', '.shots', 'diff')
mkdirSync(outDir, { recursive: true })

const root = path.resolve(import.meta.dirname, '..')
const prototype =
  ref === 'prototype'
    ? await serve(path.join(root, 'design-research/mockups/direction-h-en'))
    : null
const browser = await chromium.launch()

async function shoot(url, width, theme) {
  const page = await newThemedPage(browser, { width, height: 900, theme })
  await page.goto(url)
  await settle(page)
  const png = await page.screenshot({ fullPage: true })
  await page.context().close()
  return png
}

for (const name of pages) {
  for (const width of widths) {
    for (const theme of themes) {
      let reference
      if (prototype) reference = await shoot(prototype.url + routes[name].prototype, width, theme)
      else {
        const file = path.join(ref, `${name}-${width}${theme === 'dark' ? '-dark' : ''}.png`)
        if (!existsSync(file)) continue
        reference = readFileSync(file)
      }
      const build = await shoot(buildUrl + routes[name].build, width, theme)
      const canvas = await newThemedPage(browser, { width: 400, height: 300 })
      const result = await canvas.evaluate(
        async ([a, b, w]) => {
          const load = async (s) => {
            const img = new Image()
            img.src = `data:image/png;base64,${s}`
            await img.decode()
            return img
          }
          const [ia, ib] = await Promise.all([load(a), load(b)])
          const h = Math.max(ia.naturalHeight, ib.naturalHeight)
          const cv = document.createElement('canvas')
          cv.width = w * 3 + 20
          cv.height = h
          const x = cv.getContext('2d')
          x.fillStyle = '#f0f' // magenta = no pixels on that side (pages of different height)
          x.fillRect(0, 0, cv.width, h)
          x.drawImage(ia, 0, 0)
          x.drawImage(ib, w + 10, 0)
          const da = x.getImageData(0, 0, w, h)
          const db = x.getImageData(w + 10, 0, w, h)
          const out = x.createImageData(w, h)
          let changed = 0
          for (let i = 0; i < da.data.length; i += 4) {
            const d = Math.max(...[0, 1, 2].map((k) => Math.abs(da.data[i + k] - db.data[i + k])))
            if (d > 60) changed++
            const v = Math.min(255, d * 3)
            out.data.set([v, d > 60 ? v : 0, 0, 255], i)
          }
          x.putImageData(out, w * 2 + 20, 0)
          return {
            pct: ((changed / (w * h)) * 100).toFixed(1),
            heights: [ia.naturalHeight, ib.naturalHeight],
            png: cv.toDataURL('image/png').split(',')[1],
          }
        },
        [reference.toString('base64'), build.toString('base64'), width],
      )
      await canvas.context().close()
      const label = `${name}-${width}-${theme}`
      writeFileSync(path.join(outDir, `${label}-cmp.png`), Buffer.from(result.png, 'base64'))
      const [hRef, hBuild] = result.heights
      console.log(
        `${label.padEnd(24)} ${result.pct.padStart(5)}% pixels differ   height ref ${hRef} build ${hBuild} (${hBuild - hRef >= 0 ? '+' : ''}${hBuild - hRef})`,
      )
    }
  }
}
await browser.close()
prototype?.close()
