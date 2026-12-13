// Opens a page in a given theme for both the site and the prototype:
// the site (next-themes) reads localStorage 'theme'; the prototype follows prefers-color-scheme.
export async function newThemedPage(browser, { width, height, theme = 'light' }) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme })
  await context.addInitScript((value) => localStorage.setItem('theme', value), theme)
  return context.newPage()
}

/** Waits for network quiet and web fonts, so screenshots and measurements are stable. */
export async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
}
