// Responsive sweep (build brief, Guidelines D2/E1) across engines, widths, short screens, zoom and text size.
// Usage: node scripts/sweep.mjs <url> <block-selector> [widths] [--open=<selector>] [--engines=a,b]
//   <url>: a full page URL on next start or a preview, e.g. http://localhost:3100/case-studies
//   <block-selector>: the page's key blocks (e.g. 'main section'), measured and checked at each size
//   --open: clicked first at each size when visible and not aria-expanded="true" (menus at small sizes)
//   --engines: subset of chromium-16,webkit-16,firefox-12,firefox-16,firefox-20,firefox-32
// One page per engine, resized through every size (catches stale layout that fresh loads miss).
// Text size comes from Firefox's default-font pref, never an injected html{font-size}: em media
// queries ignore that, so it gives false results.
// Flags: OVERFLOW (sideways scroll), UNREACHABLE (block above/left of the page), OFFSCREEN-RIGHT,
// COVERED (something sits on top of a visible link/button; one kept off-screen until focused,
// like a skip link, is focused first). Exit 1 on any flag.
// Screenshots in .shots/: firefox-20 at every width, firefox-32 at 320/1280, chromium at short sizes.
// The sweep doesn't judge looks: open the screenshots.
import { chromium, firefox, webkit } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const [url, selector, widthList] = args.filter((a) => !a.startsWith('--'))
if (!url || !selector)
  throw new Error('usage: sweep.mjs <url> <block-selector> [widths] [--open=<sel>] [--engines=...]')

const open = option('open')
const widths = (widthList ?? '320,360,375,480,600,719,720,768,900,1023,1024,1100,1280,1440,1920')
  .split(',')
  .map(Number)
const sizes = [
  ...widths.map((width) => ({ width, height: 900, label: `${width}` })),
  { width: 568, height: 320, label: 'landscape 568x320' },
  { width: 667, height: 375, label: 'landscape 667x375' },
  { width: 844, height: 390, label: 'landscape 844x390' },
  { width: 640, height: 360, label: 'zoom 200% (1280x720)' },
  { width: 320, height: 256, label: 'zoom 400% (1280x1024)' },
]
const fontPref = (px) => ({ firefoxUserPrefs: { 'font.size.variable.x-western': px } })
const allRuns = {
  'chromium-16': () => chromium.launch(),
  'webkit-16': () => webkit.launch(),
  'firefox-12': () => firefox.launch(fontPref(12)),
  'firefox-16': () => firefox.launch(),
  'firefox-20': () => firefox.launch(fontPref(20)),
  'firefox-32': () => firefox.launch(fontPref(32)),
}
const engines = option('engines')?.split(',') ?? Object.keys(allRuns)
const shotsDir = path.resolve(import.meta.dirname, '..', '.shots')
mkdirSync(shotsDir, { recursive: true })
const name = new URL(url).pathname.replace(/^\/|\/$/g, '').replaceAll('/', '-') || 'home'

let problems = 0
for (const engine of engines) {
  const browser = await allRuns[engine]()
  const page = await browser.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const root = await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)
  console.log(`\n${engine} (root ${root})`)

  for (const { width, height, label } of sizes) {
    await page.setViewportSize({ width, height })
    await page.waitForTimeout(250) // let transitions settle
    if (open) {
      const el = page.locator(open).first()
      if (!(await el.isVisible())) console.log(`${label}: (${open} hidden, checked closed)`)
      else if ((await el.getAttribute('aria-expanded')) !== 'true') {
        await el.click()
        await page.waitForTimeout(400)
      }
    }
    const result = await page.evaluate((sel) => {
      // behavior 'instant': with scroll-behavior: smooth the page would still be mid-scroll
      scrollTo({ top: 0, behavior: 'instant' })
      const doc = document.documentElement
      const blocks = [...document.querySelectorAll(sel)].filter(
        (e) => getComputedStyle(e).visibility !== 'hidden' && e.getClientRects().length,
      )
      const rects = blocks.map((e) => e.getBoundingClientRect())
      const flags = []
      const over = doc.scrollWidth - doc.clientWidth
      if (over > 0) flags.push(`OVERFLOW ${over}`)
      if (rects.some((b) => b.top + scrollY < -1 || b.left + scrollX < -1))
        flags.push('UNREACHABLE')
      if (rects.some((b) => b.right > doc.clientWidth + 1)) flags.push('OFFSCREEN-RIGHT')
      const offscreen = (b) =>
        b.bottom < 0 || b.right < 0 || b.top > innerHeight || b.left > innerWidth
      const covered = [...document.querySelectorAll('a[href], button')].filter((e) => {
        if (getComputedStyle(e).visibility === 'hidden' || !e.getClientRects().length) return false
        e.scrollIntoView({ block: 'center', behavior: 'instant' })
        // Positioned off-screen until focused (a skip link): check it where it appears.
        const focusFirst = offscreen(e.getClientRects()[0])
        if (focusFirst) e.focus()
        const box = e.getClientRects()[0] // first line box: a wrapped link has a hollow middle
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        if (focusFirst) e.blur()
        return !e.contains(hit)
      })
      scrollTo({ top: 0, behavior: 'instant' })
      if (covered.length)
        flags.push(
          `COVERED ${covered.map((e) => e.textContent.trim().slice(0, 20) || e.outerHTML.slice(0, 40)).join(' | ')}`,
        )
      return {
        flags,
        h1: Math.round(document.querySelector('h1')?.getBoundingClientRect().height ?? 0),
        blocks: rects.map((b) => [b.x, b.y + scrollY, b.width, b.height].map(Math.round).join(',')),
      }
    }, selector)
    problems += result.flags.length
    console.log(
      `${label}: ${result.flags.length ? `${result.flags.join(' ')} ` : ''}h1=${result.h1} blocks(x,y,w,h)= ${result.blocks.join(' | ')}`,
    )
    // Browsers cap screenshots at 32767px: a very tall page (32px text at 320px) gets its first screen only.
    const shot = async (suffix) => {
      const tall = await page.evaluate(() => document.documentElement.scrollHeight > 32000)
      await page.screenshot({ path: path.join(shotsDir, `${name}-${suffix}.png`), fullPage: !tall })
    }
    if (engine === 'firefox-20' && height === 900) await shot(`ff20-${width}`)
    if (engine === 'firefox-32' && height === 900 && [320, 1280].includes(width))
      await shot(`ff32-${width}`)
    if (engine === 'chromium-16' && height !== 900) await shot(`short-${width}x${height}`)
  }
  await browser.close()
}

console.log(`\n${problems ? `${problems} problem(s) flagged` : 'No problems flagged'}`)
process.exitCode = problems ? 1 : 0
