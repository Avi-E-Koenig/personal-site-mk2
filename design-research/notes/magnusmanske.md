# magnusmanske.de

Measured live 2026-12-12 at 1440x900, 768x900 and 390x844 (Chromium, Linux). One hand-written HTML page (10KB) + one commented stylesheet, zero scripts. The most relevant of the two sites: a personality-led, backend-minded page that looks designed without cards, images or motion.

## Analysis

| Topic | Finding |
|---|---|
| Visual identity | Lab notebook / man page: mono headings and labels, sans prose, hairline rules, one coloured DNA strip. [light](../screenshots/magnusmanske/magnusmanske-desktop-fold.png), [dark](../screenshots/magnusmanske/magnusmanske-dark-fold.png) |
| Palette, light | paper `#F6F7F9`, panel `#FFFFFF`, ink `#171B21`, soft `#5A6472`, faint `#8A93A1`, rule `#DCE1E8`, accent `#1F4E9C`, accent-bg `#E7EDF8` |
| Palette, dark | paper `#0F1319`, panel `#141A22`, ink `#E6EAF0`, soft `#97A3B4`, faint `#6D7A8B`, rule `#232C38`, accent `#7AAEFF`, accent-bg `#17233A` |
| Data colours | A `#2E7D4F`/`#57C98A`, C `#1F5FBF`/`#6AA5FF`, G `#B5761B`/`#E0A94A`, T `#C0392B`/`#F0776A` (light/dark). Used only in the strip. |
| Gradients | Only as a mask: the strip fades out from 82% to 100% |
| Typography | Mono (`ui-monospace, SFMono-Regular, Menlo, Consolas...`) for H1, labels and links list; system sans for prose. No webfonts. Our shots show Liberation fallbacks; Macs get SF Mono / SF. |
| Scale | H1 `clamp(33.6px, 7vw, 52px)`/600, -0.035em; tagline 19; body 17/28; aside 15; role 13 mono; H2 13/600 mono caps, 0.12em; dt 12 mono caps, 0.1em; eyebrow 12, 0.14em |
| Hierarchy | One large element (the name), then everything is 12-19px, separated by face, case and colour rather than size |
| Layout/grid | 832px (52rem) container. From 928px each section is `10rem 1fr` with a 3rem gap; fact list nests `6.5rem 1fr` inside. Prose capped at 544px (34rem). |
| Whitespace | Uniform 36px section padding above and below each rule; calm, but monotone |
| Hero | Domain eyebrow, name, one-line identity, mono role line, strip, deadpan caption |
| Navigation | **None** - no menu, anchors or back-to-top |
| Cards/containers | None, apart from the strip panel (1px border, 2px radius) |
| Project showcase | Prose with inline links; no visuals or metrics |
| Experience | Definition list: NOW / THEN / DOES / WRITES / KNOWN FOR / TRAINING |
| Backgrounds/textures | Flat |
| Borders/shadows/depth | 1px rules, 1px dotted rows, 2px aside bar; no shadows |
| Animation | None (0 running animations). Single transition: link underline colour, 120ms ease-out |
| Hover | Underline goes from 35% accent to 100%; text does not move |
| Iconography | None |
| Dark/light | OS preference only, by swapping CSS variables; no toggle |
| Reduced motion | Durations forced to 0.01ms (from CSS; effectively moot here) |
| Responsive | Mobile-first: fact list becomes two columns at 544px, hanging headings at 928px. [768px](../screenshots/magnusmanske/magnusmanske-tablet-fold.png), [390px](../screenshots/magnusmanske/magnusmanske-mobile-fold.png). No overflow. |
| Distinctive | DNA strip, dry asides, print stylesheet, "no JavaScript" footer |

## Elements

### 1. Domain-data signature strip
- **Screenshot:** [strip](../screenshots/magnusmanske/magnusmanske-strip.png)
- **Description:** A row of DNA bases, each in a `<span>` coloured by letter, 13px mono at 0.18em tracking, `nowrap` + `overflow:hidden`, trailing edge faded by `mask-image`. Six letters (GAATTC) get a tint and 2px accent underline; the caption explains: "EcoRI site, in case you were wondering." `aria-hidden`.
- **Why it works:** Decoration made of real domain material. Insiders get the joke, outsiders get a texture, and it could not belong to anyone else.
- **How to adapt:** Same role, Avi's material: one thin strip tracing a production order through the MES he built, e.g. `ORDER > NEST > CUT > BEND > WELD > QC > ERP`, with the write-back to ERP highlighted and a dry caption ("The part that used to be a spreadsheet."). Stage names and the joke are placeholders; **confirm with Avi**. Colour by system (app / SQL Server / ERP), 3 hues max. RTL: either translate the stages and let the flow run right-to-left, or keep code-like tokens in a `dir="ltr"` island; do not mix. Flip the mask direction for RTL. On mobile keep the highlighted token inside the visible width.
- **Complexity:** S static, M if steps light up once on load
- **Compatible with:** mono labels, hairlines, flat backgrounds. **Clashes with:** other hero ornaments, stat cards right below it, terminal-window mockups.

### 2. Hanging section labels
- **Screenshot:** [facts](../screenshots/magnusmanske/magnusmanske-facts.png)
- **Description:** From 58rem each `<section>` is `grid-template-columns: 10rem 1fr; column-gap: 3rem`. The H2 is a 13px mono caps label in the first column; below that width it stacks.
- **Why it works:** The label column is a scan index, so prose can stay narrow and the page still fills the width. Replaces boxes with alignment.
- **How to adapt:** Replace the three home cards (Quick Snapshot, What I'm Looking For, How I Work) with ruled rows: label at inline-start, content at inline-end. Grid mirrors under `dir="rtl"` by itself. **Hebrew has no capitals, and tracking hurts it:** use Heebo 600 at 14-15px with normal letter-spacing for `he`.
- **Complexity:** S
- **Compatible with:** ledgers, sticky labels, editorial type. **Clashes with:** bento grids, centred headings, nested cards.

### 3. NOW / THEN / DOES fact list
- **Screenshot:** [desktop](../screenshots/magnusmanske/magnusmanske-facts.png), [mobile](../screenshots/magnusmanske/magnusmanske-dark-mobile-facts.png)
- **Description:** A semantic `<dl>` with one- or two-word mono keys and full-sentence answers.
- **Why it works:** Answers a recruiter's questions in about ten seconds, with voice. Verbs beat "Skills / Experience".
- **How to adapt:** NOW, BUILDS, DATABASES, STRENGTH, LOOKING FOR, WHERE, filled from current copy ("Oracle PL/SQL, MSSQL, MongoDB"; "understanding existing systems quickly and improving them safely"). This can absorb the four stat cards, whose "100% Remote-ready" is a weak metric. Hebrew keys need their own short words, not literal translations.
- **Complexity:** S
- **Compatible with:** hanging labels, ledgers. **Clashes with:** stat tiles or bullet cards repeating the same facts.

### 4. Mono for metadata, sans for prose
- **Screenshot:** [light fold](../screenshots/magnusmanske/magnusmanske-desktop-fold.png)
- **Description:** Mono marks names, labels and identifiers; sans carries sentences. The 52px mono H1 uses -0.035em tracking to close mono gaps.
- **Why it works:** Face signals role, so size and colour can stay quiet. Says "engineer" without a fake terminal.
- **How to adapt:** Add one mono webfont via `next/font` for labels, stack names and dates only; keep Inter/Heebo for headings and prose. Most mono fonts lack Hebrew, so scope mono to Latin tokens and let Hebrew labels use Heebo 600; otherwise the browser picks a mismatched fallback.
- **Complexity:** S
- **Compatible with:** ledgers, strips, hairlines. **Clashes with:** display serifs plus a third face, rounded playful UI.

### 5. Annotated link list
- **Screenshot:** [links](../screenshots/magnusmanske/magnusmanske-links.png)
- **Description:** Flex rows: mono link with `min-width: 8rem`, then a 14px note; 1px dotted rule under each. Notes have jokes: "the code, warts and all", "hire me and pay me more money".
- **Why it works:** Each link says why to click. Reads better than an icon row and needs no icons.
- **How to adapt:** `/contact` and the footer: GitHub "this site's source included", LinkedIn "the formal version", WhatsApp "fastest reply", Email. Confirm each claim is true first. Make the whole row a 44px target. Wrap phone, email and handles in `<bdi dir="ltr">`.
- **Complexity:** S
- **Compatible with:** hanging labels, minimal footers. **Clashes with:** social icon rows, button clusters.

### 6. Underline that firms up on hover
- **Screenshot:** [rest](../screenshots/magnusmanske/magnusmanske-link-rest.png), [hover](../screenshots/magnusmanske/magnusmanske-link-hover.png), [focus](../screenshots/magnusmanske/magnusmanske-link-focus.png)
- **Description:** Real `text-decoration`, 1px, offset .18em, colour `color-mix(in srgb, var(--accent) 35%, transparent)` to full accent in 120ms ease-out. Focus: 2px accent outline, 2px offset.
- **Why it works:** Always identifiable as a link, no layout shift, wraps across lines, works in any direction.
- **How to adapt:** Replace `.link` in `globals.css`, which today shows an underline only on hover, with this pattern: `underline decoration-accent-600/35 hover:decoration-accent-600 underline-offset-4`. Direction-neutral, unlike a sliding `::after` line.
- **Complexity:** S
- **Compatible with:** everything. **Clashes with:** animated gradient or sliding underlines.

### 7. Asides in a second voice
- **Screenshot:** [links + aside](../screenshots/magnusmanske/magnusmanske-links.png), [full page](../screenshots/magnusmanske/magnusmanske-desktop-full.png)
- **Description:** 15px soft text, 2px rule-coloured bar, 14px indent; holds a dry one-liner after the facts ("Three implementations of the same idea across twenty years. Call it persistence, call it a diagnosis.").
- **Why it works:** Separates fact from comment, so personality never muddies the claims. Three uses on the page, so it stays special.
- **How to adapt:** One aside per case study with the lesson learned, in Avi's words. Use `border-inline-start` and `padding-inline-start` (the original uses `-left` and would break in RTL). Write Hebrew asides fresh; dry humour does not translate literally.
- **Complexity:** S (writing is the work)
- **Compatible with:** long prose, hanging labels. **Clashes with:** testimonial blocks, coloured callouts.

### 8. Theme as a short token table
- **Screenshot:** [dark](../screenshots/magnusmanske/magnusmanske-dark-fold.png)
- **Description:** 8 UI roles + 4 data hues. Dark mode only reassigns variables; data hues get lighter variants rather than being reused.
- **Why it works:** The dark theme keeps the same character, and data colours stay legible.
- **How to adapt:** `globals.css` already uses RGB-triplet tokens. Add `--data-1..3` pairs and an `--accent-tint`, and use them only in diagrams and the strip. Keep the existing toggle.
- **Complexity:** S
- **Compatible with:** SVG diagrams, strips. **Clashes with:** one-off hex values in components.

### 9. Print stylesheet
- **Screenshot:** none (CSS source only; print output not rendered)
- **Description:** White background, black text, strip hidden.
- **Why it works:** A cheap sign of care for an audience that still prints.
- **How to adapt:** Print styles for case studies and `/resume`: hide nav, toggles and strip; print link URLs.
- **Complexity:** S
- **Compatible with / clashes with:** anything / nothing.

## Weaknesses
- **Faint text fails contrast.** `#8A93A1` on `#F6F7F9` is **2.89:1** and `#6D7A8B` on `#0F1319` is **4.26:1**, at 12px. It is used for the fact keys, caption and footer. Use the soft token instead (5.6:1 and 7.28:1). The ochre G on white is 3.77:1 (decorative, `aria-hidden`).
- **The strip loses its point on mobile.** At 390px the panel ends at x=366 and the highlighted site starts at x=374, so the caption explains something invisible.
- **No navigation** over 3075px (4441px mobile). Acceptable for one page, not for Avi's six.
- **No visuals or outcomes.** Strong claims (MediaWiki, NASA use) are buried in paragraphs. He can rely on fame; Avi needs evidence up front.
- **Uniform rhythm:** every section has the same weight, so nothing after the hero stands out.
- **Deliberately unhelpful contact section** ("Darwinian spam filter!"). Funny here, harmful for someone seeking work.
- **Role line and fact list disagree:** the role line still lists Wellcome Sanger in the present, the list ends it in 2025.
- **Mono H1 depends on the visitor's OS;** with Liberation Mono or Consolas it looks plainer than with SF Mono.
- **Impressum page is off-system:** no masthead or width cap, text runs the full viewport. Not screenshotted on purpose: it shows a postal address.
- **Trend risk:** mono caps labels + hairlines + off-white is now a common "engineer minimal" look. The strip and voice make this one distinctive; without equivalents, Avi's version would read as generic.

Not verified: rendering in SF Mono, print output, screen-reader behaviour.
