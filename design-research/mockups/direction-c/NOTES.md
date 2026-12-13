# Direction C: The Cut Sheet

Home opens with an L-shaped metal remnant. The introduction sits in its cut-out corner, and six real links are nested on the sheet as parts. Everything below the sheet is deliberately quiet.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#E1E5E5` | `#171C1D` | page, and what shows through holes |
| `--sheet` | `#B4BDBE` | `#2B3435` | stock, "looking for" band |
| `--part` | `#F2F5F4` | `#414D4E` | cut parts, strip |
| `--ink` / `--soft` | `#1A2122` / `#465052` | `#E4EAE8` / `#B2BDBC` | text, focus ring / secondary text |
| `--line` | `#9BA6A7` | `#4B5859` | hairlines |
| `--enamel` | `#1F5A43` | `#27634B` | brand surface (hover `#174935` / `#2F7358`) |
| `--enamel-ink` | `#1F5A43` | `#8ECBAF` | links, active nav |
| `--cut` / `--kerf` | `#D9480F` | `#F0743A` / `#B8673F` | torch during the trace / outline at rest |
| label | `#FBFBF8` paper, `#15191A` print, `#3F494A` keys | same | contact label |

## Type

Display: Saira (wdth 75-85) with Noto Sans Hebrew on the same width axis. Text: Noto Sans / Noto Sans Hebrew, width 100. Both scripts confirmed as the rendered fonts through `document.fonts` and Chromium's platform-font query, not by eye.

| Role | Size | Weight / width |
|---|---|---|
| H1 | 41-67px, line 1.0 (he 1.08) | 700 / 75% |
| Factory part title | 58 sheet units (41 on the tall sheet) | 700 / 75% |
| H2 | 30-42px | 650 / 78% |
| List statements | 21-28px | 550 / 82% |
| H3, terms | 19-20px | 650 / 82% |
| Lead, Case Study prose | 18px, line 1.55-1.7 | 400 |
| Body | 17px, line 1.65 | 400 |
| Part text | 14px minimum, scales with the sheet | 400 |

## Contrast (WCAG ratio, computed from the tokens)

| Pair | Light | Dark |
|---|---|---|
| ink on ground / sheet / part | 12.88 / 8.53 / 14.90 | 14.12 / 10.47 / 7.19 |
| soft on ground / part | 6.54 / 7.57 | 8.93 / 4.55 |
| white on enamel / hover | 7.52 / 9.58 | 6.58 / 5.27 |
| enamel-ink on ground | 6.36 | 9.27 |
| label print / keys on paper | 17.08 / 8.95 | same |

Part against sheet is only 1.75 (light) and 1.46 (dark). Parts are identified by their text, not by that edge.

## Borrowed

- magnusmanske, domain-data strip: became the process strip with the ERP write-back highlighted. Also the hanging section headings.
- serhatdundar, one art system: the sheet geometry is the only illustration, reused as the Case Study figure.

## How the nest works

- Each part is one `<a>` sized to its own bounding box, with one SVG outline for the wide sheet and one for the tall sheet. Only the drawn shape is clickable, so overlapping boxes do not steal clicks.
- Coordinates are in sheet units and mirrored once for Hebrew; text is never mirrored.
- Wide sheet from 1100px, tall one-column sheet below.
- The trace runs once per browser session (about 1.5s), is skipped for reduced motion, and never runs without JavaScript. The drawing is complete either way.

## New copy to approve

Marked `NEW COPY` in the HTML, all built from existing copy:

- EN: "The factory system" and its sentence; the four gains listed under it; "From cutting plan to ERP" and "Production modules I built for the factory."; "ERP write-back"; the three figure captions ("to build it", "One developer and no engineering team"); "Online"; "1 system of record"; "More Case Studies".
- HE: the equivalents, plus "כתיבה חוזרת ל-ERP" and "לקריאת העבודה". A native reader should check them.
- Shortened, not marked: Services descriptions and the contact text.

## Known weak points

- The hand-drawn nest is tuned to the current headline lengths. Adding a fourth Case Study means redrawing two outlines.
- Between 700 and 1100px the tall sheet keeps to 560px and leaves empty space beside it.
- The tall sheet is about 1,190px long on a phone, so the process strip starts well below the fold.
- Resume appears three times on Home: nav, primary button and a part.
- The Case Study figure uses dimension lines for months and people. They are labels, not a scale.
- The "Download PDF" part opens the live Resume page, not the file. Pages that are not part of this mockup link to the live site, and the Case Study has no Hebrew version here.
- The strip order suggests one sequence. Confirm that it matches how the factory runs.
- Tested only in Chromium. `light-dark()` and container units need browsers from 2024 on.
