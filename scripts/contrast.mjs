// Contrast table for the design tokens in both themes (WCAG 2.2: 1.4.3 text, 1.4.11 non-text).
// Usage: node scripts/contrast.mjs   → prints a Markdown table; exit 1 if any pair fails.
// Token values are read from styles/tokens.css (light = first :root block, dark = :root.dark),
// so the table can't drift from the stylesheet. The dark band's local overrides come from
// the prototype's .band rule and are listed here until the band's CSS module exists (phase 2).
import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8')
const block = (selector) => {
  const start = css.indexOf(`${selector} {`)
  return Object.fromEntries(
    [...css.slice(start, css.indexOf('}', start)).matchAll(/--([\w-]+):\s*(#[0-9a-f]{3,6})/gi)].map(
      ([, name, value]) => [name, value],
    ),
  )
}
const light = block(':root')
const dark = { ...light, ...block(':root.dark') }
// Inside the dark featured band (prototype .band): its own surface and text colours.
const band = (t) => ({ ...t, bandPaper: '#182e25', bandLink: '#8ecbaf' })

const hex = (h) => {
  const v = h.length === 4 ? [...h.slice(1)].map((c) => c + c).join('') : h.slice(1)
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255)
}
const lum = (h) =>
  hex(h)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [foreground, background, minimum, what it is]
const pairs = [
  ['ink', 'paper', 4.5, 'body text'],
  ['ink', 'surface', 4.5, 'text on cards and figures'],
  ['soft', 'paper', 4.5, 'secondary text, metadata'],
  ['soft', 'surface', 4.5, 'secondary text on cards'],
  ['forest-ink', 'paper', 4.5, 'links'],
  ['forest-ink', 'surface', 4.5, 'links on cards'],
  ['on-forest', 'forest', 4.5, 'primary button text, hub node text'],
  ['signal', 'paper', 4.5, 'metrics, outcome phrases'],
  ['signal', 'surface', 4.5, 'outcome phrases on cards'],
  ['signal', 'paper', 3, 'focus ring (1.4.11)'],
  ['signal', 'surface', 3, 'focus ring on cards (1.4.11)'],
  ['line', 'paper', 3, 'diagram lines, node borders, hover/focus card border (1.4.11)'],
  ['line', 'surface', 3, 'diagram lines on figures (1.4.11)'],
  ['forest', 'surface', 3, 'hub node, legend swatch (1.4.11)'],
  ['deep-ink', 'deep', 4.5, 'band: text'],
  ['deep-soft', 'deep', 4.5, 'band: secondary text'],
  ['bandLink', 'deep', 4.5, 'band: links'],
  ['signal-deep', 'deep', 3, 'band: focus ring (1.4.11)'],
  ['deep-line', 'deep', 3, 'band: lines (1.4.11)'],
  ['deep-ink', 'bandPaper', 4.5, 'band: text on node cards'],
]

let failures = 0
console.log('| Pair | Use | Min | Light | Dark |')
console.log('| --- | --- | --- | --- | --- |')
for (const [fg, bg, min, use] of pairs) {
  const cells = [band(light), band(dark)].map((t) => {
    const r = ratio(t[fg], t[bg])
    if (r < min) failures++
    return `${r.toFixed(2)}${r < min ? ' **FAIL**' : ''} (${t[fg]} / ${t[bg]})`
  })
  console.log(`| \`${fg}\` on \`${bg}\` | ${use} | ${min}:1 | ${cells.join(' | ')} |`)
}
console.log(failures ? `\n${failures} pair(s) below the minimum` : '\nAll pairs pass.')
process.exitCode = failures ? 1 : 0
