import { expect, test, type Page } from '@playwright/test'

const KEY = 'avi-koenig:settings'
const darkPaper = 'rgb(18, 25, 23)' // --paper in the dark theme
const lightPaper = 'rgb(238, 240, 236)'

/** The body background as soon as the HTML is parsed, before any app JavaScript runs:
 *  what the first paint shows. */
async function firstPaintBackground(page: Page) {
  return page.evaluate(() => (window as unknown as { __firstBg: string }).__firstBg)
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      ;(window as unknown as { __firstBg: string }).__firstBg = getComputedStyle(
        document.body,
      ).backgroundColor
    })
  })
})

test('follows the system theme when nothing is stored', async ({ browser }) => {
  for (const [colorScheme, bg, name] of [
    ['light', lightPaper, 'Switch to dark theme'],
    ['dark', darkPaper, 'Switch to light theme'],
  ] as const) {
    const context = await browser.newContext({ colorScheme })
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('body')).toHaveCSS('background-color', bg)
    await expect(page.getByRole('button', { name })).toBeVisible()
    await context.close()
  }
})

test('the toggle switches theme and the choice survives a reload without a flash', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await expect(page.locator('body')).toHaveCSS('background-color', darkPaper)
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeFocused()

  await page.reload()
  expect(await firstPaintBackground(page)).toBe(darkPaper)
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()

  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.reload()
  expect(await firstPaintBackground(page)).toBe(lightPaper)
})

test('a stored choice wins over the system setting', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(
    (key) => localStorage.setItem(key, JSON.stringify({ theme: 'light' })),
    KEY,
  )
  await page.goto('/')
  expect(await firstPaintBackground(page)).toBe(lightPaper)
})

test('saving keeps other stored settings, and broken storage falls back to the system theme', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript((key) => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem(key, JSON.stringify({ theme: 'nonsense', later: 1 }))
      sessionStorage.setItem('seeded', '1')
    }
  }, KEY)
  await page.goto('/')
  expect(await firstPaintBackground(page)).toBe(lightPaper) // invalid value → system
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? ''), KEY)
  expect(stored).toEqual({ theme: 'dark', later: 1 })

  await page.evaluate((key) => localStorage.setItem(key, '{not json'), KEY)
  await page.reload()
  expect(await firstPaintBackground(page)).toBe(lightPaper)
})
