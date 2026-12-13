# Direction A: same bones, sharper

Open `index.html`, `index.he.html` or `case-study.html` directly. Pages not mocked link to the live site.

**Idea:** the site keeps its structure (top bar, hero with portrait, figures, content, footer). Two things carry the craft: the portrait stands on the fourth cell of the figures strip, and one 2px line runs from each Case Study's headline to its Outcome.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| canvas | `#E9EDF4` | `#151C27` | Page |
| surface | `#FFFFFF` | `#1F2836` | Bar, footer, strip, parent card, two-audience panel |
| ink | `#121B2B` | `#EBF0F8` | Headings, figures, leads |
| text | `#3A475B` | `#BDC8D8` | Body |
| muted | `#536076` | `#9AA7BB` | Role, metadata |
| line | `#CFD7E3` | `#354154` | Dividers |
| thread | `#8C9CB4` | `#62728B` | Thread line, bullets |
| accent | `#1D4596` | `#A3C0F7` | Interactive elements only |
| accent-strong | `#14336F` | `#C6D8FB` | Hover (raises contrast) |
| panel | `#17294A` | `#2D4674` | Outcome only, once per Case Study |
| on-panel / text | `#FFFFFF` / `#CFDAEC` | `#FFFFFF` / `#DBE5F5` | Text in the Outcome |

CSS `light-dark()` holds both themes in one list. No class follows the OS; `.light` / `.dark` on `<html>` override it. Needs a 2024 or newer browser.

## Type

IBM Plex Sans + IBM Plex Sans Hebrew (300, 400, 500, 600); IBM Plex Mono 400 for the stack list only. Checked through Chrome's rendered-font report: no system fallback on any page.

| Role | Desktop | 390px | Weight / line height |
|---|---|---|---|
| Hero H1 | 62 | 38 | 600 / 1.04 (he 1.12) |
| Case Study page H1 | 56 | 36 | 600 / 1.05 |
| Figures | 56 | 40 | 300 / 1.1 |
| Case Study title | 44 | 30 | 600 / 1.1 |
| Outcome lead | 40 Home, 44 page | 30 | 600 / 1.12 |
| H2 | 28 | 24 | 600 / 1.2 |
| Lead | 24 | 20 | 400-500 / 1.35 |
| Intro, body, small | 19, 17, 15 | same | 400 / 1.55-1.6 |

Top-to-body ratio 3.65 (today 2.75). Negative tracking on Latin only; Hebrew is 0.

## Contrast (computed in the browser; lowest pairs)

| Pair | Light | Dark |
|---|---|---|
| ink / canvas | 14.69 | 14.95 |
| text / canvas | 8.01 | 10.12 |
| text / surface | 9.41 | 8.78 |
| muted / canvas | 5.42 | 7.02 |
| muted / surface | 6.36 | 6.09 |
| accent / canvas | 7.63 | 9.32 |
| button label / accent | 8.96 | 9.40 |
| panel text / panel | 10.25 | 7.38 |

## Borrowed

- Figma comments file: thread line, indent on the parent's text edge, tinted canvas with borderless cards, accent means interactive. Dropped: rails, avatars, counters. Approach sits on the canvas instead of in a card.
- devjoys: figures strip with shared dividers, sticky facts aside, bright first sentence with quieter detail.
- Current site: bar and footer, portrait on the end side, section names, copy.

## New copy to approve

| Where | English | Hebrew | Source |
|---|---|---|---|
| H1 | I understand existing systems quickly and improve them safely. | אני מבין מערכות קיימות במהירות ומשפר אותן באופן בטוח. | `snapshot.item4` |
| Figure 1 | ~18 months as a factory's only developer | חודשים כמפתח היחיד במפעל | `factory-mes` |
| Figure 3 | ~20 modules in production | מודולים ב-Production | Services, production |
| Figure 4 | 200+ automated test files, from unit to end-to-end | קובצי בדיקות אוטומטיות, מבדיקות יחידה ועד קצה-לקצה | Services, CI/CD |
| Approach lead | Roughly 18 months, as the sole engineer | כ-18 חודשים, כמהנדס יחיד | `factory-mes` |
| Link | Read the Case Study | לקריאת העבודה המלאה | new |
| Case page | Role, Duration, Users; the seven part names under Approach; "What the modules do for the business"; "Five of about 20 production modules."; "More Case Studies" | - | `factory-mes`, Services modules |

Also cut or reworded for length: Situation, Approach and Outcome on Home; em dashes became commas or full stops.

**Check these facts:**
- `services.ts` does not say outright that the 200+ test files belong to the factory platform. The strip shows them beside factory figures.
- The modules come from Services, which describes a manufacturer's platform. The mockup assumes that is the `factory-mes` engagement.
- `services.ts` says "For about 18 months I've led development" (ongoing), the Case Study says "Over roughly 18 months I built" (finished), so the 18 will date.

## Weak points

- The H1 is about improving existing systems, but the lead Case Study is mostly a new build.
- It is still a sans-serif, blue, rounded-surface site. Better made, not a new identity.
- The portrait is a 400px source shown at 272 x 340. It is soft on high-density screens; a larger original is needed.
- 18 months and 50 people appear in the strip and again in the Case Study below it.
- On the case page the aside stops being useful once read; the space beside the thread is empty if sticky is not noticed.
- The case page has no visual of the product. A drawn system diagram would help, but needs facts the copy does not give.
- The Hebrew Home links to an English Case Study, because only English was in scope.
- Home on mobile is long, about 4,500px.
