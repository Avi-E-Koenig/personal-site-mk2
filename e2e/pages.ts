import type { Browser } from '@playwright/test'

/** Every route the site serves. Add a page here when it ships, and the suites cover it.
 *  `current` is the nav item marked aria-current="page" there, if any. */
export const pages: readonly { path: string; title: RegExp; current?: string }[] = [
  { path: '/', title: /Avi Koenig/ },
  {
    path: '/case-studies/cutting-optimization',
    title: /^Cutting optimization on the factory floor/,
    current: 'Work',
  },
]

/** An unmatched URL: the 404 page gets the same journey and axe checks as a real page. */
export const notFoundPath = '/no-such-page'

export const themes = ['light', 'dark'] as const
export type Theme = (typeof themes)[number]

/**
 * A page whose system colour scheme is `theme`. With no stored choice the site follows
 * the system setting, so this is the first-visit state in that theme.
 */
export async function themedPage(browser: Browser, theme: Theme) {
  const context = await browser.newContext({ colorScheme: theme })
  return context.newPage()
}
