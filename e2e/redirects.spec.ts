import { expect, test } from '@playwright/test'

// Old /en and /he links (spec #33, story 19), and trailing slashes: each is exactly one 308
// straight to the final English URL (proxy.ts). maxRedirects 0 shows that first answer alone.

const cases = [
  ['/en', '/'],
  ['/en/', '/'],
  ['/en/x', '/x'],
  ['/en/x/', '/x'],
  ['/he', '/'],
  ['/he/', '/'],
  ['/he/x/', '/x'],
  ['/x/', '/x'],
  ['/en/case-studies/cutting-optimization', '/case-studies/cutting-optimization'],
  ['/he/case-studies/cutting-optimization/?ref=old', '/case-studies/cutting-optimization?ref=old'],
  ['/en/?a=1&b=2', '/?a=1&b=2'],
  ['/EN', '/'],
  ['/He/x', '/x'],
] as const

for (const [from, to] of cases) {
  test(`${from} → one 308 to ${to}`, async ({ request, baseURL }) => {
    const res = await request.get(from, { maxRedirects: 0 })
    expect(res.status()).toBe(308)
    // Next sends the Location relative to the site
    expect(new URL(res.headers()['location']!, baseURL).href).toBe(new URL(to, baseURL).href)

    // the target answers itself: no second hop
    const next = await request.get(to, { maxRedirects: 0 })
    expect(next.status()).not.toBe(308)
    expect(next.status()).not.toBe(307)
  })
}

for (const path of ['/', '/case-studies/cutting-optimization']) {
  test(`${path} answers 200 with no redirect`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 })
    expect(res.status()).toBe(200)
  })
}

test('a path that only starts with the letters is not a locale', async ({ request }) => {
  const res = await request.get('/enx', { maxRedirects: 0 })
  expect(res.status()).toBe(404)
})

// The old site's routes (#43, Avi 2026-12-13): one hop from every form, prefixed or slashed.
// 307 where the real page may come back, 308 where the move is final (lib/redirects.ts).
const legacyRoutes = [
  ['/resume', '/resume.pdf', 308],
  ['/services', '/', 307],
  ['/mindset', '/#how', 307],
  ['/contact', '/#contact', 307],
  ['/case-studies', '/#work', 308],
] as const

for (const [old, to, status] of legacyRoutes) {
  for (const from of [old, `${old}/`, `/en${old}`, `/he${old}/`]) {
    test(`${from} → one ${status} to ${to}`, async ({ request, baseURL }) => {
      const res = await request.get(from, { maxRedirects: 0 })
      expect(res.status()).toBe(status)
      expect(new URL(res.headers()['location']!, baseURL).href).toBe(new URL(to, baseURL).href)

      const next = await request.get(to, { maxRedirects: 0 })
      expect(next.status()).toBe(200)
    })
  }
}

test('an old route keeps its query string', async ({ request, baseURL }) => {
  const res = await request.get('/Mindset/?ref=cv', { maxRedirects: 0 })
  expect(res.status()).toBe(307)
  expect(new URL(res.headers()['location']!, baseURL).href).toBe(
    new URL('/?ref=cv#how', baseURL).href,
  )
})

// The fragment rides in the Location header; each engine must keep it and land on the section.
for (const [old, hash] of [
  ['/mindset', 'how'],
  ['/contact', 'contact'],
  ['/case-studies', 'work'],
] as const) {
  test(`${old} lands on Home's #${hash}`, async ({ page, baseURL }) => {
    await page.goto(old)
    expect(page.url()).toBe(new URL(`/#${hash}`, baseURL).href)
    await expect(page.locator(`#${hash}`)).toBeInViewport()
  })
}
