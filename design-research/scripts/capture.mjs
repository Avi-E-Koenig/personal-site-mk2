// Usage: node capture.mjs <url> <outDir> <prefix> [--dark|--light] [--scroll] [--reduced]
// Captures desktop (1440x900) + mobile (390x844): fold and full-page PNGs, plus computed-style JSON.
// Resolves the globally installed Playwright, so the site package.json stays untouched.
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'playwright/'))
const { chromium } = require('playwright')

const [url, outDir, prefix, ...flags] = process.argv.slice(2)
if (!url || !outDir || !prefix) {
  console.error('Usage: node capture.mjs <url> <outDir> <prefix> [--dark|--light] [--scroll] [--reduced]')
  process.exit(1)
}
const has = (f) => flags.includes(f)
mkdirSync(outDir, { recursive: true })

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
}

const browser = await chromium.launch()
for (const [name, opts] of Object.entries(VIEWPORTS)) {
  const ctx = await browser.newContext({
    ...opts,
    colorScheme: has('--dark') ? 'dark' : 'light',
    reducedMotion: has('--reduced') ? 'reduce' : 'no-preference',
  })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'load', timeout: 45000 })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `${outDir}/${prefix}-${name}-fold.png` })
  if (has('--scroll')) {
    // Step through the page so scroll-triggered reveals fire before the full-page shot
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 150))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(800)
  }
  await page.screenshot({ path: `${outDir}/${prefix}-${name}-full.png`, fullPage: true })
  const styles = await page.evaluate(() => {
    const count = {}
    const bump = (k, v) => { (count[k] ??= {})[v] = (count[k][v] ?? 0) + 1 }
    for (const el of document.querySelectorAll('body, body *')) {
      const s = getComputedStyle(el)
      if (s.display === 'none') continue
      bump('font', `${s.fontFamily.slice(0, 60)} | ${s.fontSize} | ${s.fontWeight} | lh ${s.lineHeight} | ls ${s.letterSpacing}`)
      bump('color', s.color)
      if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') bump('background', s.backgroundColor)
      if (s.backgroundImage !== 'none') bump('backgroundImage', s.backgroundImage.slice(0, 200))
      if (s.boxShadow !== 'none') bump('shadow', s.boxShadow)
      if (s.borderRadius !== '0px') bump('radius', s.borderRadius)
      if (s.animationName !== 'none') bump('animation', `${s.animationName} ${s.animationDuration}`)
    }
    const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 20)
    return {
      title: document.title,
      scrollHeight: document.documentElement.scrollHeight,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      loadedFonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
      ...Object.fromEntries(Object.entries(count).map(([k, v]) => [k, top(v)])),
    }
  })
  writeFileSync(`${outDir}/${prefix}-${name}-styles.json`, JSON.stringify(styles, null, 2))
  console.log(name, styles.title, styles.scrollHeight, 'overflow:', styles.horizontalOverflow)
  await ctx.close()
}
await browser.close()
