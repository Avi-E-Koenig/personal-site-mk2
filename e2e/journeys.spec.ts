import { expect, test } from '@playwright/test'
import { pages } from './pages'

for (const { path, title } of pages) {
  test(`${path} renders in English with its title, a main landmark and one h1`, async ({
    page,
  }) => {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveCount(1)
  })
}
