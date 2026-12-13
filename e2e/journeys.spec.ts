import { expect, test } from '@playwright/test'
import { pages } from './pages'

test.describe('pages', () => {
  for (const { path, title } of pages) {
    test(`${path} renders with one h1 and its title`, async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page).toHaveTitle(title)
      await expect(page.locator('h1')).toHaveCount(1)
    })
  }
})

test('nav: home → case studies by link', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.getByRole('navigation').getByRole('link', { name: 'Case Studies' }).click()
  await expect(page).toHaveURL(/\/case-studies$/)
  await expect(page.locator('h1')).toBeVisible()
})

test('theme toggle survives a reload', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
})
