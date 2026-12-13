import { expect, test } from '@playwright/test'

// English only (ADR 0005): no Hebrew URLs in the sitemap, no hreflang alternates.
test('the sitemap lists no /he URLs', async ({ request }) => {
  const body = await (await request.get('/sitemap.xml')).text()
  expect(body).toContain('<loc>')
  expect(body).not.toMatch(/\/he[/<"]/)
})

test('pages carry lang="en" and no hreflang', async ({ page }) => {
  await page.goto('/case-studies')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0)
})
