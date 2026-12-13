# Direction H, "Working Drawing": notes

Implements design-review-v2.md sections B and C, with owner-confirmed facts applied (~50 people, 12–17% measured, ~50-year-old manufacturer, 9+ years, confirmed AI assistant, owner-supplied About). Client stays anonymous.

The bold element is the hero system map, an inline SVG of real systems with labelled data flows. Everything else is quiet: hairlines, sheet numbers, one dark band.

## Files
- `index.html` (EN home), `index.he.html` (HE home, RTL), `case-study.html` (cutting optimization, EN), `style.css`, `script.js`, `profile-pic.jpg` (400x400 original, cropped by CSS only)
- Captures: `../../screenshots/mockups/direction-h/` (home-en, home-he, case-study-en light, desktop and mobile; home-en-dark, home-he-dark)

## Tokens (as in spec B)
| Token | Light | Dark |
|---|---|---|
| paper | `#eef0ec` | `#121917` |
| surface | `#f8f9f6` | `#1b2522` |
| ink | `#1a2122` | `#e5ebe8` |
| soft | `#475254` | `#a9b6b2` |
| rule (decorative) | `#b9c1bf` | `#34423e` |
| line (diagram edges, borders) | `#6f7b78` | `#7f8d89` |
| forest (button, hub node) | `#1f5a43` | `#2a6a51` |
| forest-ink (links) | `#1f5a43` | `#8ecbaf` |
| deep (featured band) | `#12261e` | `#0c1512` |
| signal (results, active flow) | `#b23c0a` | `#f0743a` |
Band-only: text `#e5ebe8`, soft `#a9bdb5`, line `#5d7068`, signal `#f0743a`.

Theme: `html.light` / `html.dark`; with no class, follows the OS. `script.js` adds the theme toggle and stores the choice. Node highlighting is pure CSS (`:has()`), so nothing depends on JS.

## Type
Frank Ruhl Libre 500 (h1 64/38, h2 40/30, metrics 72/52), IBM Plex Sans 400/500/600, IBM Plex Sans Hebrew 400/500/600, IBM Plex Mono 400 (annotations, EN only; Hebrew annotations use Plex Sans Hebrew). No uppercase, no tracking on Hebrew.
Verified with `CSS.getPlatformFontsForNode` + `document.fonts`: EN h1 Frank Ruhl Libre, body IBM Plex Sans, labels IBM Plex Mono; HE h1 Frank Ruhl Libre, body/labels/diagram IBM Plex Sans Hebrew, LTR stack lines IBM Plex Mono. No system fallbacks.

## Contrast (WCAG, computed)
| Pair | Light | Dark |
|---|---|---|
| ink / paper | 14.25 | 14.76 |
| soft / paper | 7.03 | 8.51 |
| soft / surface | 7.63 | 7.51 |
| link / paper | 7.04 | 9.61 |
| white / forest (button, hub) | 8.07 | 6.40 |
| signal / paper | 5.17 | 6.17 |
| signal / surface | 5.61 | 5.44 |
| diagram line / surface (graphics, 3:1 needed) | 4.16 | 4.55 |
| band text / band soft / band link / band signal | 13.15 / 8.05 / 8.56 / 5.50 | 15.36 / 9.40 / – / – |
All AA. `rule` hairlines are decorative and are below 3:1 on purpose.

## Schematic
- Desktop: SVG in the hero's right column (name, descriptor, headline and both actions above the fold at 1440x900). Nodes are focusable `role="button"` groups with `aria-describedby` pointing at the visible caption list. Hover/focus turns a node's edges, labels and caption `signal`.
- HE: coordinates re-laid out by hand (ERP at the inline start, on the right), no transforms; text stays unflipped.
- Mobile (<900px): the SVG and captions are hidden and the same nodes render as a vertical flow (ERP, then backend hub, then four branches with flow labels).

## NEW COPY (all marked `<!-- NEW COPY: owner to approve -->` in the HTML)
EN home: hero headline + sub (spec option 1, with ~50); descriptor "Backend & Integration Engineer"; "9+ years building production systems"; "Discuss a role or project"; map title "System map, metal-cladding and CNC manufacturer"; legend; 5 diagram captions; impact labels and qualifiers ("people use it daily / approximate", "measured", "per supplier document, down from up to half a day"); featured h2 "Manufacturing systems and Priority ERP", lead, ownership paragraph (spec C fix), facts list (incl. "A ~50-year-old metal-cladding and CNC manufacturer"), four parts; "Three pieces of the same system, and earlier roles"; cutting / OCR / AI sheet titles and summaries; AI flow labels; "Where I fit on a team" + 3 role texts + evidence links; shortened mindset principles; About (owner-supplied text); meta description.
Case study: title, lead, facts, results qualifiers, "What the operator sees" figure caption, 5 steps, "What I built", role paragraph, "About the numbers", next link.
HE home: all of the above translated, plus the About translation.

## Known weak points
- "Read the case study" (featured) and Résumé/Services links go to `#`: the flagship page is not part of this prototype. HE links to the EN cutting case study (labelled "באנגלית").
- Spec asked for an expanded, annotated schematic in the featured section. I left it out so the same diagram does not appear twice; the band uses facts and parts instead.
- Cutting detail sheet on desktop: the card is stretched by the two cards beside it, so there is empty space around the illustration.
- Dark theme: the featured band (`deep #0c1512`) is only slightly darker than paper, so the band reads weakly.
- Sheet-number labels appear on every section (spec motif); close to BRIEF's "mono eyebrow on every section". Sentence case, no tracking, but worth a second look.
- HE: "IDF drill instructor" translated as "מדריך סדר בצה״ל". Owner should confirm the right term.
- Figma import: `:has()` highlighting and the breakpoint swap (SVG vs vertical flow) will not carry over; capture both widths as separate frames.
