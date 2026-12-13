// Assembles reference-analysis.md and ui-inspiration-library.md from notes/*.md + notes/_*-intro.md.
// Run from anywhere: node design-research/scripts/build-docs.mjs. Edit the notes, not the outputs.
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = [
  ['magnusmanske', 'magnusmanske.de', 'https://magnusmanske.de/'],
  ['devjoys', 'cv.devjoys.com', 'https://cv.devjoys.com/'],
  ['paduraru', 'paduraru.com', 'https://paduraru.com/'],
  ['serhatdundar', 'serhatdundar.com', 'https://www.serhatdundar.com/'],
  ['figma', 'Figma: interactive-comments-section', 'https://www.figma.com/design/6ms98bDmlvwSrUH4O0aOHv/interactive-comments-section'],
]
const read = (f) => readFileSync(path.join(root, 'notes', f), 'utf8')
const section = (md, name) => {
  const part = md.split(/^## /m).find((s) => s.startsWith(name))
  if (!part) throw new Error(`Missing "## ${name}"`)
  return part.slice(part.indexOf('\n') + 1).trim().replaceAll('../screenshots/', 'screenshots/').replace(/^### /gm, '#### ')
}

const build = (intro, names) =>
  [read(intro).trim(), ...SOURCES.map(([key, title, url]) => {
    const md = read(`${key}.md`)
    const body = names.map((n) => (names.length > 1 ? `### ${n}\n\n` : '') + section(md, n)).join('\n\n')
    return `## ${title}\n\nSource: ${url}\n\n${body}`
  })].join('\n\n') + '\n'

writeFileSync(path.join(root, 'reference-analysis.md'), build('_analysis-intro.md', ['Analysis', 'Weaknesses']))
writeFileSync(path.join(root, 'ui-inspiration-library.md'), build('_library-intro.md', ['Elements']))
