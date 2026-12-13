# Design directions

**Updated after a second round in Figma: G is now the recommendation.** See [the second round](#second-round-three-ideas-drawn-in-figma). The text below covers the first round.

Three directions, each built as a working mockup (Home in English and Hebrew, plus the factory Case Study, light and dark). A fourth is a concept only.

**First-round recommendation: C, with B's factory sentence in place of C's dimension lines.** If the hand-drawn sheet feels like too much to maintain, choose B. Reasons are at the end.

| | A: Same bones, sharper | B: The Ledger | C: The Cut Sheet |
|---|---|---|---|
| In one line | Today's site, properly crafted | Editorial, bilingual, no cards | Site sections as parts nested on a metal sheet |
| Memorable | Low to medium | Medium to high | High |
| Risk | Still forgettable | Near familiar serif-magazine territory | Gimmick, upkeep of the drawing |
| Upkeep | Low | Low | Medium |
| Effort (estimate) | 3-5 days | 5-8 days | 8-12 days |

Effort is my estimate for one developer covering all six pages in both languages. It excludes copy approval and a new portrait.

## A: Same bones, sharper

![A, Home](screenshots/mockups/direction-a/home-desktop-full.png)

[Mockup](mockups/direction-a/index.html) · [Hebrew](mockups/direction-a/index.he.html) · [Case Study](mockups/direction-a/case-study.html) · [tokens and notes](mockups/direction-a/NOTES.md)

- **Philosophy:** a returning visitor recognizes the site and trusts it more.
- **Color:** cool blue-grey canvas `#E9EDF4`, white surfaces, deep blue `#1D4596` for interactive things only, one navy panel `#17294A` for the Outcome.
- **Type:** IBM Plex Sans with IBM Plex Sans Hebrew, one family drawn for both scripts. Plex Mono for the stack list only.
- **Layout:** same order as today. The portrait stands on one strip of four figures.
- **Components:** the Case Study is a thread. One 2px line runs from Situation through Approach to a filled Outcome panel.
- **Motion:** 120-200ms color and underline changes.
- **References used:** thread, indent and tinted canvas (Figma); figures strip and sticky facts (devjoys).
- **For:** quickest, safest, easy to maintain; the thread suits the existing content fields.
- **Against:** still a blue sans-serif site. It fixes the craft, not the anonymity. The headline sells improving existing systems while the lead Case Study is mostly a new build.

## B: The Ledger

![B, Home](screenshots/mockups/direction-b/home-en-desktop-full.png)

[Mockup](mockups/direction-b/index.html) · [Hebrew](mockups/direction-b/index.he.html) · [Case Study](mockups/direction-b/case-study.html) · [tokens and notes](mockups/direction-b/NOTES.md)

- **Philosophy:** type, alignment and rules do the work. Hebrew and English are a designed pair, not a toggle.
- **Color:** petrol-grey paper `#DBE5E7`, petrol ink `#10242C`, one orange `#9A4311` taken from the shirt in the portrait.
- **Type:** Frank Ruhl Libre for display, Heebo for text, both in both scripts.
- **Layout:** the headline appears in both scripts, facing each other; the second is also the language link. Then a full-width factory band, then hanging labels and ledger rows.
- **Components:** no cards. The factory sentence lines up 50 / 18 / 50 as a column that still reads as prose.
- **Motion:** underline and accent shifts only.
- **References used:** belief headline and large portrait (paduraru); hanging labels, fact list and underlines (magnusmanske); archive ledger (serhatdundar).
- **For:** the strongest storytelling, the best use of Hebrew, the least to maintain.
- **Against:** the lower half of Home is conventional. It depends on a large portrait, and the current file is only 400x400.

## C: The Cut Sheet

![C, Home](screenshots/mockups/direction-c/home-desktop-full.png)

[Mockup](mockups/direction-c/index.html) · [Hebrew](mockups/direction-c/index.he.html) · [Case Study](mockups/direction-c/case-study.html) · [tokens and notes](mockups/direction-c/NOTES.md)

- **Philosophy:** the identity comes from the work itself. Avi integrated CNC sheet nesting into a factory's ERP, so the site is laid out like a nested sheet.
- **Color:** galvanized greys (`#E1E5E5`, `#B4BDBE`), machine-enamel green `#1F5A43`, orange `#D9480F` for cut paths.
- **Type:** Saira with condensed Noto Sans Hebrew for display; Noto Sans for text.
- **Layout:** introduction in the sheet's cut-out corner, six real links as interlocking parts, then quiet sections below.
- **Components:** process strip ending in the ERP write-back; contact block as a pallet label.
- **Motion:** one 1.5s cut trace per session, skipped under reduced motion. The drawing is complete without it.
- **References used:** identity from domain material (magnusmanske); one art system (serhatdundar).
- **For:** nobody else could have this site. It starts an interview conversation, and the claim is readable before the drawing needs explaining.
- **Against:** outlines are hand-fitted to the current headlines, so a fourth Case Study means redrawing. The sheet is long on phones and leaves empty space between 700 and 1100px. Dimension lines for months and people look like measurements but are not to scale.

## Second round: three ideas drawn in Figma

[Figma file](https://www.figma.com/design/spZIGM1onKgWERytOJXacN): Home at desktop and phone width for each, plus a Hebrew phone version of G. These are still pictures with editable layers. There is no dark theme, working page or keyboard check yet. Text contrast passes AA in the pairs checked.

**Updated recommendation: G.** It is as memorable as C and reads faster, and it has no hand-fitted outlines to maintain.

### E: Same Record

![E](screenshots/mockups/figma-ideas/e-same-record.png)

One record shown in an old system and a new one, with the same data and actions. This replaces concept D below. **For:** shows the modernization work instead of describing it; speaks to clients. **Against:** undersells the factory story, and half of the first screen is deliberately ugly. Estimate: 5-7 days.

### F: System Map

![F](screenshots/mockups/figma-ideas/f-system-map.png)

The factory platform as a transit map. The same line then carries each Case Study from Situation to Outcome. **For:** technical readers see the architecture at once. **Against:** transit maps are a familiar device, recruiters may skip it, and the connections are inferred from the copy, so the owner must check them. Estimate: 6-9 days.

### G: One to Fifty

![G](screenshots/mockups/figma-ideas/g-one-to-fifty.png)

Every shape is a real number: one developer, 50 people, 50 years, 18 months. [Hebrew phone version](screenshots/mockups/figma-ideas/g-mobile-hebrew.png). **For:** understood in seconds, simple to build, mirrors cleanly. **Against:** the strong orange will not suit everyone, and the first screen rests on one project. If the factory is 40 years old, the ruler changes too. Estimate: 5-7 days.

## D: Behavior Preserved (concept, since drawn as E)

One control re-renders the same page as an old system and as a modern one: same content, same links, same behavior. It demonstrates "Behavior over elegance" instead of stating it. It could be added later to any direction, for example on Mindset. It is not a base for the whole site, because it doubles the styling work and hides content behind a trick. About 3 extra days.

## Why C (first round)

1. The audit's main finding was anonymity. A does not solve it, B partly does, C does.
2. The concept is true. CNC nesting and ERP write-back are in the Case Study, so it can be defended in an interview.
3. Everything below the sheet is plain and readable, so the risk is contained in one component.

What I would change in C before building:

- Replace the dimension lines with B's 50 / 18 / 50 sentence, which says the same thing better.
- Keep the part outlines in one data file per layout, with a plain list of links as the fallback.
- Use a two-column sheet between 700 and 1100px, and shorten the phone version.
- Drop one of the three Resume links.

**Do not** combine B's serif with C's sheet, or A's thread with C's strip. Each pair has two ideas competing for the same job.

## Open questions for the owner

1. Are the Case Studies off Home on purpose? They were commented out in commit `117ba6b`. All three mockups bring them back.
2. Is the factory 40 or 50 years old? The resume PDF says 40, the site says 50, and it is in the headline.
3. Do the ~20 modules and 200+ test files belong to the factory system? (A)
4. Does the process strip match the order in which the factory works? (C)
5. Is there a portrait larger than 400x400?
6. New headlines and labels in both languages are listed in each `NOTES.md`. The Hebrew needs a native read.
