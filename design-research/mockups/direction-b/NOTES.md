# Direction B, "The Ledger": notes

## Idea
Palette from one photograph: the shirt gives the accent, its cool complement gives paper and ink. The memorable move is the two scripts facing each other in the hero (each line starts from its own edge, and the second line is also the link to the other language). The factory sentence then puts its three figures on one vertical spine, like a ledger column that still reads as prose.

## Tokens
| Role | Light | Dark |
|---|---|---|
| Paper | `#dbe5e7` | `#12242b` |
| Ink | `#10242c` | `#dfe9eb` |
| Soft text | `#40565e` | `#a3b7bd` |
| Rule | `#a9babf` | `#3a515a` |
| Accent | `#9a4311` | `#e98a4e` |
| Band ground | `#10242c` | `#1c343d` |
| Band text / accent | `#e3ecee` / `#e98a4e` | same |

Shirt samples average about `#c56b32` to `#ce6c2e`; darkened for light, lightened for dark.

## Contrast (computed)
| Pair | Light | Dark |
|---|---|---|
| Ink on paper | 12.49 | 12.94 |
| Soft on paper | 6.04 | 7.67 |
| Accent on paper | 5.14 | 6.25 |
| Band text on band | 13.35 | 10.88 |
| Band accent on band | 6.26 | 5.11 |

Hairlines are decorative and below 3:1.

## Type
Frank Ruhl Libre 400/500 for display, Heebo 400/500/600 for text. Family use checked in Chromium (`CSS.getPlatformFontsForNode`) on the Hebrew Home: web fonts only, no system fallback.

| Step | English | Hebrew |
|---|---|---|
| h1 | 46-90px, leading .98, tracking -.022em | 42-82px, leading 1.1, no tracking |
| Mindset statement | 42-80px | 38-72px |
| h2 | 34-56px | 32-50px |
| h3, ledger rows | 24-33px, leading 1.14 | 23-31px, leading 1.22 |
| Factory sentence | 26-44px, figures 4.6x | 25-41px, figures 4.6x |
| Lead / case prose / body | 22 / 20 / 17px | same |

## Borrowed
- paduraru: belief statement as headline, large portrait as the only image, thick underline for the active nav item.
- magnusmanske: hanging labels, short fact list, annotated contact links, underline that firms up on hover.
- serhatdundar: archive ledger (hairline rows, no cards), applied to Case Studies; whole row is the link.

## New copy to approve (marked in the HTML)
- Headline, EN and HE; the factory sentence, EN and HE; the pulled statement and outcome line on the Case Study page; "More Case Studies".
- Unmarked short labels: What I do, Now, Builds, Databases, Looking for, Duration, In use by, the Approach part names, "Read the factory Case Study", and their Hebrew counterparts. Outcome lines and the Approach list are cut down from `content/case-studies.ts`.

## Known weak points
- Serif display, hairlines and petrol ink still sit near familiar editorial territory. Distinction rests on the hero pair and the figure spine; below Case Studies the page is quieter and more conventional.
- The factory appears twice on Home (band and first ledger row), by choice, so the ledger is a complete index.
- The portrait source is 400x400 and shown at 340x425, so it is soft on high-density screens. A larger original is needed.
- The right third is empty beside the intro and Mindset on wide screens.
- Mobile shows all six nav links in two rows: nothing hidden, but about 130px of header.
- Resume, the other two Case Studies and the Hebrew Case Study have no page here. Résumé links are `#`; the two rows link to the Case Studies section; the Hebrew rows open the English Case Study.
- `light-dark()` needs browsers from 2024 on; production would need a fallback.
