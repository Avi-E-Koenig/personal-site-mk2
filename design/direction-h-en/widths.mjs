// Usage: node widths.mjs <outDir>  : checks index + case study at several widths for horizontal overflow, saves full-page PNGs.
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import path from 'node:path'
import { mkdirSync } from 'node:fs'
const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'playwright/'))
const { chromium } = require('playwright')
const out = process.argv[2]; mkdirSync(out, { recursive: true })
const dir = path.dirname(new URL(import.meta.url).pathname)
const browser = await chromium.launch()
for (const page of ['index', 'case-study']) for (const w of [360, 430, 768, 1024]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: 'light' })
  const pg = await ctx.newPage()
  await pg.goto(`file://${dir}/${page}.html`, { waitUntil: 'load' }); await pg.waitForTimeout(1500)
  const r = await pg.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const over = [...document.querySelectorAll('body *')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > vw + 0.5 || b.left < -0.5) && getComputedStyle(e).display !== 'none' }).slice(0, 8).map((e) => `${e.tagName}.${e.className?.baseVal ?? e.className}`)
    const small = [...document.querySelectorAll('body *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && e.getClientRects().length && parseFloat(getComputedStyle(e).fontSize) < 15).map((e) => `${e.tagName}.${e.className?.baseVal ?? e.className}:${getComputedStyle(e).fontSize}`)
    return { overflow: document.documentElement.scrollWidth > vw, over, small: [...new Set(small)].slice(0, 12) }
  })
  await pg.screenshot({ path: `${out}/${page}-w${w}-full.png`, fullPage: true })
  console.log(page, w, JSON.stringify(r))
  await ctx.close()
}
await browser.close()
