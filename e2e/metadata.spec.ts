import { expect, test } from '@playwright/test'
import { pages } from './pages'

// Titles, descriptions and Open Graph text per page (spec #33, story 20), and the sitemap.
for (const { path, title } of pages) {
  test(`${path}: canonical URL and Open Graph text`, async ({ page }) => {
    await page.goto(path)
    const meta = (property: string) =>
      page.locator(`meta[property="${property}"]`).getAttribute('content')
    const url = `https://avi-koenig.dev${path === '/' ? '' : path}`

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url)
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', url)
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      url,
    )
    expect(await meta('og:title')).toMatch(title)
    expect(await meta('og:title')).toBe(await page.title())
    expect(await meta('og:description')).toBe(
      await page.locator('meta[name="description"]').getAttribute('content'),
    )
    expect(await meta('og:url')).toBe(url)
    expect(await meta('og:site_name')).toBe('Avi Koenig')
    expect(await meta('og:type')).toBe('website')
    expect(await meta('og:locale')).toBe('en_US')
  })
}

test('the sitemap lists every page', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const { path } of pages) {
    expect(xml).toContain(`<loc>https://avi-koenig.dev${path === '/' ? '/' : path}</loc>`)
  }
})
