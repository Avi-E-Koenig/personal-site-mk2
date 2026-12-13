import { expect, test } from '@playwright/test'

// Hebrew was removed (ADR 0005): old /he links must land on the English page, not a 404.
const cases = [
  { from: '/he', to: '/' },
  { from: '/he/case-studies', to: '/case-studies' },
  { from: '/he/contact', to: '/contact' },
]

for (const { from, to } of cases) {
  test(`${from} redirects 308 to ${to}`, async ({ request, baseURL }) => {
    const response = await request.get(from, { maxRedirects: 0 })
    expect(response.status()).toBe(308)
    expect(new URL(response.headers()['location'], baseURL).pathname).toBe(to)
  })
}
