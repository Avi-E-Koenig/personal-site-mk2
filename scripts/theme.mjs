// Opens a page in a given theme for both the site and the prototype. Both follow the system
// colour scheme when no choice is stored, so emulating prefers-color-scheme gives the same
// first-visit theme on each side.
export async function newThemedPage(browser, { width, height, theme = 'light' }) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme })
  return context.newPage()
}

/** Waits for network quiet and web fonts, so screenshots and measurements are stable. */
export async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
}
