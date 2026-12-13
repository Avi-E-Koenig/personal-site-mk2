// axe-core on one page in one state, in Chromium (build brief, Guidelines E2). The Playwright suite
// (e2e/a11y.spec.ts) runs every page × theme in CI; this is for exploring a state by hand.
// Usage: node scripts/axe.mjs <url> [--theme=light|dark] [--width=1440] [--click=<sel>]... [--fill=<sel>=<value>]...
//   --click/--fill run in the order given; --fill splits at the first '=' outside [...] brackets.
// Prints violations, plus "incomplete" as CHECK BY HAND (measure those yourself). Exit 1 on violations.
// axe covers a subset of WCAG and can be wrong: keyboard and screen-reader passes still apply.
import AxeBuilder from '@axe-core/playwright'
import { chromium } from '@playwright/test'
import { newThemedPage, settle } from './theme.mjs'

const args = process.argv.slice(2)
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const url = args.find((a) => !a.startsWith('--'))
if (!url)
  throw new Error(
    'usage: axe.mjs <url> [--theme=dark] [--width=1440] [--click=<sel>] [--fill=<sel>=<v>]',
  )
const width = Number(option('width') ?? 1440)
const theme = option('theme') ?? 'light'

const splitFill = (spec) => {
  let depth = 0
  for (let i = 0; i < spec.length; i++) {
    if (spec[i] === '[') depth++
    else if (spec[i] === ']') depth--
    else if (spec[i] === '=' && depth === 0) return [spec.slice(0, i), spec.slice(i + 1)]
  }
  throw new Error(`--fill needs <selector>=<value>: ${spec}`)
}

const browser = await chromium.launch()
const page = await newThemedPage(browser, { width, height: 900, theme })
await page.goto(url)
await settle(page)
const steps = args.filter((a) => a.startsWith('--click=') || a.startsWith('--fill='))
for (const step of steps) {
  if (step.startsWith('--click=')) await page.click(step.slice(8))
  else await page.fill(...splitFill(step.slice(7)))
}
// After an interaction, let colour transitions finish (a mid-transition colour is a false contrast fail).
await page.waitForTimeout(600)

const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
  .analyze()

const report = (label, items) => {
  for (const item of items) {
    console.log(`\n${label} [${item.impact ?? 'n/a'}] ${item.id}: ${item.help}\n  ${item.helpUrl}`)
    for (const node of item.nodes.slice(0, 5))
      console.log(
        `  - ${node.target.join(' ')}\n    ${node.failureSummary?.split('\n').join('\n    ') ?? ''}`,
      )
    if (item.nodes.length > 5) console.log(`  … and ${item.nodes.length - 5} more`)
  }
}
console.log(
  `axe-core ${results.testEngine.version} on ${url} at ${width}px, ${theme}${steps.length ? `, after ${steps.join(' ')}` : ''}`,
)
report('VIOLATION', results.violations)
report('CHECK BY HAND', results.incomplete)
console.log(
  `\n${results.violations.length} violation(s), ${results.incomplete.length} to check by hand, ${results.passes.length} rules passed.`,
)
await browser.close()
process.exitCode = results.violations.length ? 1 : 0
