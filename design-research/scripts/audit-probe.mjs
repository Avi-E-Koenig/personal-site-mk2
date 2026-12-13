// Audit probe for the live site: dark captures, real font use, contrast, hover/focus, mobile nav, transitions, theme switch.
// Usage: node audit-probe.mjs  (writes PNGs + audit-probe.json to screenshots/current/)
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import path from 'node:path'
const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'playwright/'))
const { chromium } = require('playwright')
const B = 'https://avi-koenig.dev'
const O = path.resolve(import.meta.dirname, '../screenshots/current')
const out = {}
const br = await chromium.launch()
const D = { viewport: { width: 1440, height: 900 } }
const M = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
const open = async (p, opts, theme) => {
  const ctx = await br.newContext(opts)
  if (theme) await ctx.addInitScript((t) => localStorage.setItem('theme', t), theme)
  const page = await ctx.newPage()
  await page.goto(B + p, { waitUntil: 'load' }); await page.waitForTimeout(1500)
  return page
}
const lum = (c) => { const f = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2] }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2) }
const T = {
  light: { bg: [250,250,250], bg2: [244,244,245], paper: [255,255,255], primary: [24,24,27], secondary: [63,63,70], muted: [90,90,96], border: [228,228,231], borderAccent: [209,213,219], link: [37,99,235] },
  dark: { bg: [14,16,21], bg2: [21,24,31], paper: [24,27,35], primary: [244,245,247], secondary: [189,194,203], muted: [148,155,168], border: [42,46,57], borderAccent: [58,65,80], link: [96,165,250] },
}
out.contrast = {}
for (const [k, t] of Object.entries(T)) {
  const r = (out.contrast[k] = {})
  for (const fg of ['primary', 'secondary', 'muted', 'link', 'border', 'borderAccent']) for (const bg of ['bg', 'bg2', 'paper']) r[`${fg}/${bg}`] = ratio(t[fg], t[bg])
  r['accent500 marker/paper'] = ratio([59,130,246], t.paper)
  r['white/accent600 button'] = ratio([255,255,255], [37,99,235])
  r['white/accent700 hover'] = ratio([255,255,255], [29,78,216])
  r['paper/bg'] = ratio(t.paper, t.bg)
}
// OS dark, no stored theme
{ const p = await open('/', { ...D, colorScheme: 'dark' }); out.osDarkHtmlClass = await p.evaluate(() => document.documentElement.className); await p.context().close() }
for (const [n, pth] of [['home', '/'], ['services', '/services'], ['case-studies', '/case-studies'], ['resume', '/resume'], ['he-home', '/he']])
  for (const [v, o] of [['desktop', D], ['mobile', M]]) {
    const p = await open(pth, o, 'dark')
    await p.screenshot({ path: `${O}/${n}-dark-${v}-fold.png` })
    await p.screenshot({ path: `${O}/${n}-dark-${v}-full.png`, fullPage: true })
    await p.context().close()
  }
for (const n of ['services', 'contact', 'resume', 'case-studies']) { const p = await open('/he/' + n, D); await p.screenshot({ path: `${O}/he-${n}-desktop-fold.png` }); await p.context().close() }
// actual glyph fonts
out.fonts = {}
for (const pth of ['/', '/he']) {
  const p = await open(pth, D); const c = await p.context().newCDPSession(p)
  await c.send('DOM.enable'); await c.send('CSS.enable')
  const { root } = await c.send('DOM.getDocument', { depth: -1 }); out.fonts[pth] = {}
  for (const s of ['h1', 'h1 + p', '.card h2', '.eyebrow', '.btn-primary']) {
    const { nodeId } = await c.send('DOM.querySelector', { nodeId: root.nodeId, selector: s })
    out.fonts[pth][s] = (await c.send('CSS.getPlatformFontsForNode', { nodeId })).fonts.map((f) => `${f.familyName} custom=${f.isCustomFont} n=${f.glyphCount}`)
  }
  out.fonts[pth].files = await p.evaluate(() => performance.getEntriesByType('resource').filter((r) => /woff2?/.test(r.name)).map((r) => `${r.name.split('/').pop()} ${r.encodedBodySize}`))
  out.fonts[pth].faces = await p.evaluate(() => [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`))
  await p.context().close()
}
// per-page layout facts
out.pages = {}
for (const pth of ['/', '/services', '/case-studies', '/mindset', '/resume', '/contact']) {
  const p = await open(pth, D)
  out.pages[pth] = await p.evaluate(() => ({
    cards: document.querySelectorAll('.card').length, h1: [...document.querySelectorAll('h1')].map((e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return [e.textContent, r.x, r.y, s.fontSize, s.fontWeight] }),
    h2: [...document.querySelectorAll('h2')].map((e) => e.textContent), headingSizes: [...document.querySelectorAll('h2,h3')].map((e) => e.tagName + getComputedStyle(e).fontSize + '/' + getComputedStyle(e).fontWeight),
    words: document.querySelector('main').innerText.split(/\s+/).length, height: document.documentElement.scrollHeight, imgs: [...document.images].map((i) => [i.currentSrc, i.naturalWidth, i.getBoundingClientRect().width]),
    paraWidths: [...new Set([...document.querySelectorAll('main p')].map((e) => Math.round(e.getBoundingClientRect().width)))],
  }))
  await p.context().close()
}
// hover + focus
{
  const p = await open('/', D); const g = (l) => l.evaluate((e) => { const s = getComputedStyle(e); return { color: s.color, bg: s.backgroundColor, border: s.borderColor, outline: s.outline, shadow: s.boxShadow, deco: s.textDecorationLine, transform: s.transform } })
  out.hover = {}
  for (const [k, s] of [['navLink', 'nav a[href="/services"]'], ['primary', '.btn-primary'], ['secondary', '.btn-secondary'], ['statCard', '.card'], ['footerLink', 'footer a']]) {
    const l = p.locator(s).first(); await p.mouse.move(5, 500); await p.waitForTimeout(350); const a = await g(l); await l.hover(); await p.waitForTimeout(400); const b = await g(l)
    out.hover[k] = Object.fromEntries(Object.keys(a).filter((x) => a[x] !== b[x]).map((x) => [x, `${a[x]} -> ${b[x]}`]))
  }
  await p.locator('.btn-secondary').first().hover(); await p.waitForTimeout(300); await p.screenshot({ path: `${O}/state-hover-button.png`, clip: { x: 150, y: 0, width: 1140, height: 420 } })
  await p.reload(); await p.waitForTimeout(800); out.tab = []
  for (let i = 0; i < 18; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(220); out.tab.push(await p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return [e.textContent.trim().slice(0, 25) || e.getAttribute('aria-label'), s.outline, s.boxShadow.slice(0, 90)] }))
    if (i === 1) await p.screenshot({ path: `${O}/state-focus-nav.png`, clip: { x: 150, y: 0, width: 1140, height: 420 } })
    if (i === 10) await p.screenshot({ path: `${O}/state-focus-button.png`, clip: { x: 150, y: 0, width: 1140, height: 420 } }) }
  await p.context().close()
}
// mobile nav
{
  const p = await open('/', M); const b = p.getByRole('button', { name: 'Toggle menu' }); await b.tap(); await p.waitForTimeout(400)
  await p.screenshot({ path: `${O}/state-mobile-menu-open.png` })
  out.mobile = await p.evaluate(() => ({ navH: document.querySelector('nav').getBoundingClientRect().height, scrollLocked: getComputedStyle(document.body).overflow, controls: document.querySelector('[aria-label="Toggle menu"]').getAttribute('aria-controls') }))
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); out.mobile.openAfterEsc = await b.getAttribute('aria-expanded')
  await p.touchscreen.tap(195, 760); await p.waitForTimeout(400); out.mobile.openAfterOutsideTap = await b.getAttribute('aria-expanded'); out.mobile.url = p.url()
  await p.context().close()
}
// transition frames + theme + language
{
  const p = await open('/', D)
  await p.evaluate(() => { const o = document.startViewTransition?.bind(document); window.__vt = 0; if (o) document.startViewTransition = (...a) => { window.__vt++; return o(...a) } })
  const click = p.locator('nav a[href="/case-studies"]').first().click(); const t0 = Date.now(); out.transition = []
  for (let i = 0; i < 12; i++) { const f = await p.screenshot(); const t = Date.now() - t0; out.transition.push([t, p.url(), f.length]); if ([1, 3, 5].includes(i)) writeFileSync(`${O}/state-transition-${i}.png`, f) }
  await click; out.vtCalls = await p.evaluate(() => window.__vt)
  await p.goto(B + '/'); await p.waitForTimeout(800); await p.getByRole('button', { name: /Switch to dark/ }).click(); await p.waitForTimeout(50)
  out.theme = await p.evaluate(() => ({ cls: document.documentElement.className, stored: localStorage.theme, bg: getComputedStyle(document.body).backgroundColor }))
  await p.getByRole('button', { name: 'Switch to Hebrew' }).click(); await p.waitForTimeout(2000); out.lang = await p.evaluate(() => [location.href, document.documentElement.dir, document.documentElement.className])
  await p.context().close()
}
// resume iframe response
{ const r = await fetch(B + '/resume.pdf'); out.resumePdf = [r.status, Object.fromEntries(r.headers)] }
await br.close()
writeFileSync(`${O}/audit-probe.json`, JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1))
