import { expect, test } from '@playwright/test'
import { notFoundPath, pages } from './pages'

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

test('an unknown URL answers 404 with a real page: lang, title, main and one h1', async ({
  page,
}) => {
  const response = await page.goto(notFoundPath)
  expect(response?.status()).toBe(404)
  await expect(page).toHaveTitle(/Page not found/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
})
