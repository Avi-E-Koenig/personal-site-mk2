// Self-contained copies of direction-h for html_to_figma: CSS + portrait inlined, scripts removed, light theme.
// Mobile variants force the max-width media queries on and pin the page to 390px.
import fs from 'node:fs'; import path from 'node:path';
const [,, outDir] = process.argv; const dir = new URL('../mockups/direction-h-en/', import.meta.url).pathname;
const css = fs.readFileSync(dir + 'style.css', 'utf8');
const mobileCss = css.replace(/@media \(max-width: \d+px\)/g, '@media all') + '\nhtml,body{width:390px!important;max-width:390px!important;overflow:hidden}';
const img = 'data:image/jpeg;base64,' + fs.readFileSync(dir + 'profile-pic.jpg').toString('base64');
fs.mkdirSync(outDir, { recursive: true });
const build = (page, c) => fs.readFileSync(dir + page, 'utf8')
  .replace(/<script\b[\s\S]*?<\/script>/g, '')
  .replace(/<link rel="stylesheet" href="style\.css">/, `<style>${c}</style>`)
  .replace(/<html\b([^>]*)>/, (m, a) => `<html${a.replace(/class="[^"]*"/, '')} class="light">`)
  .replaceAll('profile-pic.jpg', img);
for (const [page, name] of [['index.html','home'],['case-study.html','case']]) {
  for (const [suffix, c] of [['desktop', css], ['mobile', mobileCss]]) {
    const html = build(page, c); const f = path.join(outDir, `h3-${name}-${suffix}.html`); fs.writeFileSync(f, html);
    const left = html.match(/(src|href)="(?!data:|https?:|#|mailto:|tel:)[^"]+\.(css|js|jpg|png|svg)"/g);
    console.log(f.split('/').pop(), (html.length/1024|0)+'KB', left ? 'UNRESOLVED ' + left : 'ok');
  }
}
