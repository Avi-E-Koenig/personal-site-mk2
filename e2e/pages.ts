import type { Page } from '@playwright/test'

/** Every English route the site serves. Extend this list when a page is added. */
export const pages = [
  { path: '/', title: /Avi Koenig/ },
  { path: '/services', title: /Services/ },
  { path: '/case-studies', title: /Case Studies/ },
  { path: '/mindset', title: /Mindset/ },
  { path: '/resume', title: /R[ée]sum[ée]/ },
  { path: '/contact', title: /connect/ },
] as const

export const themes = ['light', 'dark'] as const
export type Theme = (typeof themes)[number]

/** Sets next-themes' stored choice before any page script runs, so the first paint is in that theme. */
export async function useTheme(page: Page, theme: Theme) {
  await page.addInitScript((value) => window.localStorage.setItem('theme', value), theme)
}
