# Direction H, English-only v3: notes

Refines `../direction-h/` per `design-review-v3-plan.md` (P1–P5 full, P6 hover/focus only). English only: no EN/HE switch, no Hebrew font, `lang="en"`. Tokens, type scale and grid unchanged from `../direction-h/NOTES.md` (design-review-v2 B/C).

## Files
`index.html`, `case-study.html`, `style.css`, `script.js` (theme switch only), `profile-pic.jpg`, `widths.mjs` (overflow check at 360/430/768/1024; `node widths.mjs <outDir>`).
Captures: `../../screenshots/mockups/direction-h-en/` (home, home-dark, case-study; desktop + mobile) and `widths/`.

## What changed
- P1 accuracy: ~50 people; "third-party" nesting engine everywhere; 2025 – September 2026, past tense; title Full-Stack Engineer & Technical Lead; OCR flow ends in auto-submitted ERP record, then manager review; Tictuk headline removed; savings "estimated by company management".
- P2 mobile: system map rebuilt as node cards with sends/gets lines inside each card, no free edge labels; metadata ≥15px under 900px; cutting visual has no in-SVG text (labels are HTML), so it reads at 360.
- P3 cards: one anatomy (tag, title, outcome line, visual, link) for cutting / OCR / AI, aligned with CSS subgrid. ≤1100px: cutting spans the row (text beside visual), OCR + AI below; ≤900px: one column.
- P3b case study: opens with the problem, then process strip (Order data → Third-party optimization → Cutting layout → Operator tablet → ERP sync), operator view, My role box (owner-confirmed) + team, results with qualifiers.
- P4: About cut to 2 paragraphs; How I work = three principles.
- P5: experience strip, five roles.
- Orange (`signal`) only on metrics, outcome phrases and the node-hover flow. "Illustrative" stamp and the offcut outline are neutral.
- ≤1100px the hero stacks (text, then map) so the SVG stays legible at 1024.

## Weak points
- OCR and AI "How it works" and featured "Read the case study" link to `#`; only the cutting case study exists.
- The hero lead and the title-block tagline say similar things; one could go.
- Roles section ("Where I fit on a team") partly overlaps the experience strip.
- Dark featured band still reads weakly (carried over).
