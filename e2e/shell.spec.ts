import { expect, test } from '@playwright/test'
import { notFoundPath, pages } from './pages'

for (const { path, current } of [...pages, { path: notFoundPath, current: undefined }]) {
  test(`${path}: skip link, header, nav and footer`, async ({ page, browserName }) => {
    await page.goto(path)

    const nav = page.getByRole('navigation', { name: 'Main' })
    await expect(nav.getByRole('link')).toHaveText(['Work', 'Mindset', 'Résumé', 'Contact'])
    await expect(nav.getByRole('link', { name: 'Résumé' })).toHaveAttribute('href', '/resume.pdf')
    // Home and the 404 aren't in the nav, so nothing is marked current there; a case study
    // marks Work as the current section ("true"), never as this page.
    await expect(nav.locator('[aria-current]')).toHaveText(current ? [current] : [])
    if (current)
      await expect(nav.getByRole('link', { name: current })).toHaveAttribute('aria-current', 'true')
    await expect(page.getByRole('link', { name: 'Avi Koenig' })).toHaveAttribute('href', '/')
    await expect(page.getByRole('contentinfo')).toContainText('avi-koenig.dev')

    // WebKit skips links on Tab unless the OS setting is on; the skip link is checked in
    // Chromium and Firefox.
    test.skip(browserName === 'webkit', 'WebKit Tab skips links by default')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page.locator('main#main')).toBeFocused()
  })
}
