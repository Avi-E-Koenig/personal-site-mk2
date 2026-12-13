// Builds self-contained copies of the mockups for Figma's html_to_figma import:
// stylesheet and portrait inlined, scripts removed, light theme forced.
// Usage: node inline-mockups.mjs <outDir>
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const mockups = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../mockups')
const outDir = process.argv[2]
if (!outDir) throw new Error('Usage: node inline-mockups.mjs <outDir>')
mkdirSync(outDir, { recursive: true })

for (const dir of readdirSync(mockups).filter((d) => d.startsWith('direction-'))) {
  const base = path.join(mockups, dir)
  const css = readFileSync(path.join(base, 'style.css'), 'utf8')
  const portrait = `data:image/jpeg;base64,${readFileSync(path.join(base, 'profile-pic.jpg')).toString('base64')}`
  for (const page of ['index.html', 'index.he.html', 'case-study.html']) {
    const html = readFileSync(path.join(base, page), 'utf8')
      .replace(/<script\b[\s\S]*?<\/script>/g, '')
      .replace(/<link rel="stylesheet" href="style\.css">/, `<style>${css}</style>`)
      .replace(/<html\b([^>]*)>/, (m, attrs) => `<html class="light"${attrs}>`)
      .replaceAll('profile-pic.jpg', portrait)
    const out = path.join(outDir, `${dir}-${page}`)
    writeFileSync(out, html)
    const left = html.match(/(?:src|href)="(?!https?:|data:|#|mailto:|tel:)[^"]+\.(?:css|js|jpg|png|svg|woff2?)"/g)
    console.log(out, Math.round(html.length / 1024) + 'KB', left ? 'UNRESOLVED ' + left : 'ok')
  }
}
