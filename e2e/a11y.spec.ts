import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { pages, themes, useTheme } from './pages'

// Same rule set as the desktop axe.mjs: WCAG 2.0–2.2 A/AA plus axe best practices.
// axe covers a subset of WCAG and can be wrong: keyboard and screen-reader passes still apply.
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

// Known violations on today's site, waived by rule + exact node so nothing else slips through.
// Each entry names the phase that removes it; delete the entry in that phase.
const knownIssues: { rule: string; target: string; until: string }[] = [
  // EN/HE switcher: visible "EN"/"HE" isn't part of "Switch to English/Hebrew" (WCAG 2.5.3).
  {
    rule: 'label-content-name-mismatch',
    target: 'button[aria-current="true"]',
    until: 'phase 0 (Hebrew removal)',
  },
  {
    rule: 'label-content-name-mismatch',
    target: 'button[aria-label="Switch to Hebrew"]',
    until: 'phase 0 (Hebrew removal)',
  },
]
const isKnown = (rule: string, target: string) =>
  knownIssues.some((k) => k.rule === rule && k.target === target)

type Violation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number]

/** One line per failing node, minus the waived ones. */
const unwaived = (violations: Violation[]) =>
  violations.flatMap((v) =>
    v.nodes
      .map((n) => n.target.join(' '))
      .filter((target) => !isKnown(v.id, target))
      .map((target) => `${v.id}: ${v.help} at ${target}`),
  )

for (const theme of themes) {
  for (const { path } of pages) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      await useTheme(page, theme)
      await page.goto(path, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await expect(page.locator('html')).toHaveClass(
        new RegExp(theme === 'dark' ? 'dark' : '^(?!.*dark)'),
      )
      // Let colour transitions settle, or axe reads a mid-transition colour (false contrast fail).
      await page.waitForTimeout(600)
      const results = await new AxeBuilder({ page }).withTags(tags).analyze()
      if (results.incomplete.length) {
        test.info().annotations.push({
          type: 'check by hand',
          description: results.incomplete.map((r) => `${r.id}: ${r.help}`).join('; '),
        })
      }
      expect(unwaived(results.violations)).toEqual([])
    })
  }
}

// Open states (digest E2): the mobile menu, per theme.
for (const theme of themes) {
  test(`axe: / with the mobile menu open (${theme})`, async ({ page }) => {
    await useTheme(page, theme)
    await page.setViewportSize({ width: 375, height: 800 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const toggle = page.getByRole('button', { name: 'Toggle menu' })
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await page.waitForTimeout(600)
    const results = await new AxeBuilder({ page }).withTags(tags).analyze()
    expect(unwaived(results.violations)).toEqual([])
  })
}
