import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { notFoundPath, pages, themedPage, themes } from './pages'

// WCAG 2.0–2.2 A/AA plus axe best practices, the same set as scripts/axe.mjs. axe covers a
// subset of WCAG and can be wrong: the keyboard and screen-reader passes still apply.
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

// No waivers. A new one needs Avi's approval and names the rule, the exact node and the
// phase that removes it.

for (const theme of themes) {
  for (const path of [...pages.map((p) => p.path), notFoundPath]) {
    test(`axe: ${path} (${theme})`, async ({ browser }) => {
      const page = await themedPage(browser, theme)
      await page.goto(path, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      // Let colour transitions settle, or axe reads a mid-transition colour (false contrast fail).
      await page.waitForTimeout(600)
      const results = await new AxeBuilder({ page }).withTags(tags).analyze()
      if (results.incomplete.length) {
        test.info().annotations.push({
          type: 'check by hand',
          description: results.incomplete.map((r) => `${r.id}: ${r.help}`).join('; '),
        })
      }
      const violations = results.violations.flatMap((v) =>
        v.nodes.map((n) => `${v.id}: ${v.help} at ${n.target.join(' ')}`),
      )
      expect(violations).toEqual([])
      await page.context().close()
    })
  }
}

// Open state: the theme switched by the toggle (the stored-choice path), per starting theme.
for (const theme of themes) {
  test(`axe: / after switching away from ${theme}`, async ({ browser }) => {
    const page = await themedPage(browser, theme)
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page
      .getByRole('button', { name: `Switch to ${theme === 'light' ? 'dark' : 'light'} theme` })
      .click()
    await page.waitForTimeout(600)
    const results = await new AxeBuilder({ page }).withTags(tags).analyze()
    const violations = results.violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id}: ${v.help} at ${n.target.join(' ')}`),
    )
    expect(violations).toEqual([])
    await page.context().close()
  })
}

// Open state: a system-map node focused, its flows lit in signal (wide screens only; the
// drawing isn't shown below 900px).
for (const theme of themes) {
  test(`axe: / with the hub node focused (${theme})`, async ({ browser }) => {
    const page = await themedPage(browser, theme)
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.getByLabel('Backend / API services', { exact: true }).focus()
    await page.waitForTimeout(600)
    const results = await new AxeBuilder({ page }).withTags(tags).analyze()
    const violations = results.violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id}: ${v.help} at ${n.target.join(' ')}`),
    )
    expect(violations).toEqual([])
    await page.context().close()
  })
}
