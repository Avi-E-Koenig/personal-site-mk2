# devjoys: cv.devjoys.com (Mustafa Culban, Senior Backend / Full-Stack)

Measured at 1440x900 and 390x844 (Chromium, Playwright), from computed styles and the shipped CSS/JS bundle. Element crops hide the two floating widgets unless noted; the original fold shots show them.

## Analysis

**Visual identity.** "Portfolio as a running backend". Near-black blueprint canvas, amber accent, very wide display type, and one metaphor (HTTP/CLI) applied to nav, headings, buttons, filters, 404 and footer. Closest reference to Avi's audience, and also the closest to cliche.

![hero](../screenshots/devjoys/devjoys-hero-clean.png)

**Palette** (CSS custom properties)

| Token | Dark | Light |
|---|---|---|
| bg / raised / surface | `#0a0d12` / `#0f141c` / `#121924` | `#f2f3f5` / `#fff` / `#fff` |
| line / line-bright | `#1e2937` / `#2c3a4f` | `#d9dfe7` / `#bec9d6` |
| text / muted / faint | `#e8edf4` / `#93a1b5` / `#5c6b80` | `#16202c` / `#46566b` / `#7a8aa0` |
| amber / green / cyan / rose | `#ffb454` / `#5df0a2` / `#6cc7ff` / `#ff7597` | `#c47a10` / `#0e9e63` / `#1478c8` / `#d23b6c` |

Each accent has a ~12% "dim" fill (`#ffb4541f`) for pills and active states. Semantics are mostly steady: amber = action/active, green = ok/live/GET, cyan = JSON keys/git refs, rose = error.

**Contrast on page background (calculated).** Dark: text 16.5, muted 7.4, amber 11.0, green 13.4, faint **3.59**. Light: text 14.8, muted 6.75, faint **3.17**, amber **3.08**, green **3.11**, blue 4.16. "Faint" carries real content at 10-12.5px (dates, stat labels), so it fails WCAG AA (4.5).

**Typography.** Syne 700/800 (display), Instrument Sans 400 (body, 17px / 1.65), JetBrains Mono 400-700 (chrome, labels, data). Scale: hero h1 `clamp(46px, 8.5vw, 104px)`, weight 800, ls -0.03em; page h1 `clamp(34px, 5.5vw, 56px)`; section h2 `clamp(26px, 4vw, 38px)`; card h3 18-22px; lede 18-18.5px; mono 10-14px. Global heading line-height 1.08. The CSS ships no Hebrew subset for any of the three.

**Hierarchy.** Strong in the hero (104px to 19px to 18.5px). Weak below it: many bordered cards have equal weight.

**Layout / grid.** 1120px container, 28px padding (1064px content). Hero 1.15fr / .85fr; projects, principles and skills 2 x 1fr with 20px gap; experience 240px + 1fr; case study 1fr + 300px sticky aside. Home is 6082px desktop, 8812px mobile.

**Whitespace.** 110px between home sections, 28px card padding, 34px under section heads. Generous outside, dense inside.

**Hero.** Status kicker with 34px rule, solid first name and outlined surname, typed role, tagline, two CTAs, tilted photo. A 4-stat strip peeks above the fold.

**Nav.** Fixed floating bar, 1120 x 63px, 16px from top, radius 14px, `#0a0d12c7` fill. Links are paths (`/experience`); active is an amber-dim pill. Utility controls read as env vars: `ENV=dev`, `lang=en`, `find=⌘K`. It does not hide, shrink or change on scroll.

**Cards / containers.** 1px line, radius 12px, 65% opaque fill, 28px padding. One card style for nearly everything.

**Project showcase.** Home shows 3 in a 2-col grid (leaves a hole). `/projects` has 18, with live search, `?stack=ai` chips, result count, and the filter written to the URL (verified: `/projects?stack=ai`, "6/18 results"). Each project has a case study: metrics strip, numbered sections, sticky stack aside.

![project card](../screenshots/devjoys/devjoys-project-card-rest.png)

**Experience.** Two forms: a `git log --graph` on home, and a master-detail tab explorer on `/experience` (`role=tablist` / `tab` / `aria-selected` present).

**Backgrounds / textures.** Fixed `.atmosphere` layer: 3 radial glows at 4-7% alpha (amber top-left, green bottom-right, cyan top-right), a 72px line grid at 22% opacity masked by a radial gradient, and SVG `feTurbulence` grain. Subtle.

**Borders / shadows / depth.** Hairlines do most of the work. Shadows only on terminal, photo and overlays (`0 24px 60px #00000073`). In light mode that same black shadow looks heavy under the photo.

**Animation**

| Effect | Value |
|---|---|
| Scroll reveal | opacity + `translateY(26px)`, .7s `cubic-bezier(.2,.8,.2,1)`, hero stagger .08s steps; IntersectionObserver threshold .12, once |
| Typed role | 62ms/char type, 34ms/char delete, 2200ms hold, 5 roles, loops forever |
| Cursor / status dot | blink 1.1s step-end / pulse 2.4s |
| Tech marquee | 38s linear, infinite, does not pause on hover (verified) |
| Tab panel | .25s ease-out, 5px rise |

**Hover / micro-interactions.** 200-250ms colour and border changes, almost no movement. Photo straightens (.3s). Card thumbnail goes from `saturate(.85)` to 1.05 and scales 1.045 (.45s).

**Iconography.** Thin line icons, brand glyphs in the footer, plus typographic glyphs (`▸`, `—`, `→`, `[≡]`). No emoji.

**Dark / light.** Dark is the default regardless of OS preference (verified with `colorScheme: light`). Light is a full token swap; the terminal deliberately stays dark by re-declaring dark tokens in its scope. No transition on toggle.

![light](../screenshots/devjoys/devjoys-light-hero.png)

**Responsive.** Breakpoints 960 and 700px. Grids collapse to one column, stats go 2x2, nav becomes `[≡]` / `[x]` with a dropdown panel. No page-level horizontal overflow, but the git log is 773px wide in a 332px box.

![mobile nav](../screenshots/devjoys/devjoys-mobile-nav-open.png)

**Reduced motion.** CSS animations and transitions are cut to .01ms and reveals show at once. JS is not covered: the role keeps typing and the avatar video keeps playing (both verified).

**Distinctive.** Endpoint page headers, git-log career, working CLI with clickable commands, ⌘K palette, `cv.json` and `llms.txt` in the footer, recruiter brief page.

## Elements

### 1. Endpoint header
- **Screenshot:** ![](../screenshots/devjoys/devjoys-endpoint-header.png)
- **Description:** Mono line above each page h1: method pill (`GET` green / `POST` amber, 12px 700, radius 6, 12% tint), path, status, meta. Flex, 12px gap, 18px above the h1.
- **Why it works:** Eyebrow, breadcrumb and domain signal in one 13px line. Contact being `POST` is a real pun that also carries meaning.
- **How to adapt:** Replace the uppercase blue eyebrow with a mono "context line" holding true facts, e.g. `case-studies / <count> entries / updated <date>` (values from real content). Skip fake status codes and latency. Keep path tokens in `<bdi dir="ltr">` so slashes do not reorder in Hebrew; let the row itself follow `dir`.
- **Complexity:** S
- **Compatible with / clashes with:** Works with editorial headings, hairline layouts, mono accents. Clashes with a second eyebrow or badge, and with illustration-led heroes.

### 2. Career as a git log
- **Screenshot:** ![](../screenshots/devjoys/devjoys-git-log-career.png)
- **Description:** `white-space: pre` mono text, 13.5px / 1.85. Amber hash, cyan refs, muted message, faint graph glyphs. Employers are branches that merge back to main.
- **Why it works:** Overlapping jobs read correctly, and it scans faster than prose for engineers.
- **How to adapt:** Keep the branch/merge idea, drop the terminal costume: an SVG or CSS rail with lanes for employment and consulting, real HTML text beside it. Place the rail with `inset-inline-start`; mirror lane curves in RTL. One line per role, linking to a case study. This also wraps on mobile, where the original clips.
- **Complexity:** M
- **Compatible with / clashes with:** Works with timelines, hairlines, numbered sections. Clashes with a separate card timeline and with a terminal window elsewhere on the page.

### 3. Metrics strip with shared borders
- **Screenshot:** ![](../screenshots/devjoys/devjoys-stats-strip.png)
- **Description:** One container, 4 equal columns, 1px dividers, 26x24px padding. Value Syne 800 `clamp(28px, 3.6vw, 42px)`, label mono 12px uppercase ls .08em. Reused per case study. The recruiter page variant drops the box and keeps only top and bottom rules.
- **Why it works:** Reads as one instrument panel, not four competing cards.
- **How to adapt:** Merge the current four stat cards into the open-rule variant. Use `border-inline-start` dividers. Drop "100% Remote-ready" (not a metric) to the status line. Add per-case-study figures already in the copy: 50-year factory, ~18 months, ~50 users, sole developer. No uppercase or letter-spacing in Hebrew.
- **Complexity:** S
- **Compatible with / clashes with:** Works with hairline systems, large numerals, case studies. Clashes with elevated card grids and count-up animation.

### 4. Case-study reading layout
- **Screenshot:** ![](../screenshots/devjoys/devjoys-case-study-body.png)
- **Description:** 680px text column, 300px sticky aside (`stack.lock`), `#01` mono index beside each h2 at .65em. First paragraph in full text colour, the rest muted.
- **Why it works:** The bright first paragraph gives a skim path. The sticky aside keeps the stack visible.
- **How to adapt:** Direct fit for Situation / Approach / Outcome / Stack in `content/case-studies.ts`. Render the first sentence of each field in primary colour, the rest secondary. Aside holds role, duration, users, stack; grid columns flip by themselves under `dir=rtl`.
- **Complexity:** M
- **Compatible with / clashes with:** Works with metrics strip, numbered headings, long-form. Clashes with accordion or modal case studies.

### 5. Command palette
- **Screenshot:** ![](../screenshots/devjoys/devjoys-command-palette.png)
- **Description:** Ctrl/⌘+K opens a 620px dialog over an 8px-blur backdrop. Autofocused input with 2px amber inset underline, 8 rows (label plus mono path), footer "35 results, showing 8". Searches pages and projects. `role=dialog`, Esc closes.
- **Why it works:** Useful on a multi-page site, and a quiet power-user signal.
- **How to adapt:** Optional. Pages, case studies and actions (copy email, download resume, switch theme, switch language). Search both locales' titles. Add arrow-key navigation, which did not move focus here. Use a visible search button, not only the shortcut.
- **Complexity:** M
- **Compatible with / clashes with:** Works with minimal nav and keyboard-first UI. Clashes with a fake terminal (two command surfaces).

### 6. Env-var utility controls
- **Screenshot:** ![](../screenshots/devjoys/devjoys-nav-more.png)
- **Description:** `ENV=dev`, `lang=en`, `find=⌘K`: 11.5px mono chips, faint key and brighter value, radius 8. On mobile the key is hidden (`.ctl-key{display:none}`).
- **Why it works:** Shows the current state, with key/value contrast doing the labelling.
- **How to adapt:** Use the two-tone key/value styling with plain words: `theme dark`, `lang he`. Reject "dev/prod" for dark/light; nobody can decode it. Keep `aria-label`. Isolate with `<bdi>` in RTL.
- **Complexity:** S
- **Compatible with / clashes with:** Works with mono chrome and text-only nav. Clashes with icon-button toolbars.

### 7. Tilted photo in a dashed frame
- **Screenshot:** ![](../screenshots/devjoys/devjoys-photo-rest.png) ![](../screenshots/devjoys/devjoys-photo-hover.png)
- **Description:** Card rotated 1.6deg, 10px mat, `::before` dashed 1px outline at `inset:-14px`, mono caption `mustafa.jpg` with a live dot. Hover: rotate 0, scale 1.01, amber border, .3s.
- **Why it works:** One human, imperfect object in a strict grid. Hover resolves it to order.
- **How to adapt:** Enlarge Avi's 176px photo to ~280px. Keep the dashed registration outline and drop the polaroid tilt, or tilt at most 1deg. Use a caption with a fact (location, time zone). Flip the rotation sign in RTL so it leans toward the text.
- **Complexity:** S
- **Compatible with / clashes with:** Works with blueprint grids and warm accents. Clashes with other rotated elements and circular avatars.

### 8. Masked blueprint background
- **Screenshot:** ![](../screenshots/devjoys/devjoys-hero-clean.png)
- **Description:** Fixed layer: 72px grid from two 1px linear gradients at opacity .22, masked `radial-gradient(90% 70% at 50% 0, #000 30%, transparent 80%)`, plus glows and grain.
- **Why it works:** Fades before it competes with text. Pure CSS.
- **How to adapt:** Use the masked grid only, behind the hero, aligned to the real layout columns so it means something. Drop the three coloured glows, which are the generic part. Lower opacity in light mode. Symmetric, so RTL-safe.
- **Complexity:** S
- **Compatible with / clashes with:** Works with hairlines, technical diagrams, flat surfaces. Clashes with photo backgrounds, gradients, dotted textures.

### 9. Section head with quiet right-side annotation
- **Screenshot:** ![](../screenshots/devjoys/devjoys-principles.png) ![](../screenshots/devjoys/devjoys-technical-focus.png)
- **Description:** h2 left, mono 13px note right (`// principles.md`, or an amber link `GET /projects →`), baseline-aligned flex. Skill groups extend their heading with a flex `::after` hairline.
- **Why it works:** The right slot is predictable: annotation or "see all".
- **How to adapt:** h2 plus a count or link ("N case studies", "All work"). It replaces the `>` heading marker. `justify-between` flips automatically; mirror the arrow in RTL.
- **Complexity:** S
- **Compatible with / clashes with:** Works with hairline sections, stat strips. Clashes with centred headings.

### 10. Machine-readable footer links
- **Screenshot:** ![](../screenshots/devjoys/devjoys-footer.png)
- **Description:** Small mono links to `/llms.txt` and `/cv.json` beside a dry sign-off.
- **Why it works:** Real artefacts beat decorative tech styling; it proves the claim.
- **How to adapt:** Serve `/resume.json` (JSON Resume schema) generated from existing content, linked in the footer with the last-deploy commit. Keep tokens `dir=ltr`.
- **Complexity:** S
- **Compatible with / clashes with:** Works with any restrained footer. Clashes with nothing; pointless if the data goes stale.

## Weaknesses

- **Floating widgets wreck the hero.** An AI-style avatar video (bottom-left) and a product promo (bottom-right) follow every page. On mobile they cover both CTAs. ![](../screenshots/devjoys/devjoys-mobile-fold.png)
- **Fake telemetry.** The footer latency is `6 + Math.floor(Math.random()*38)` ms in the bundle, and header timings are fixed strings. For an engineer selling reliability this undercuts trust.
- **Nav blur is missing in Chromium.** The `.nav` rule ships only `-webkit-backdrop-filter`; computed `backdrop-filter` is `none`, so content shows through the bar. Worst over light screenshots. ![](../screenshots/devjoys/devjoys-light-projects.png)
- **Clipped metric.** "5%→100%" is cut off in the 2FA case study (`overflow:hidden` plus wide Syne).
- **Nav overflow in light mode.** `ENV=prod` is longer, pushing `find=⌘K` against the bar's edge.
- **"More" menu** stays open after Esc and after an outside click (verified).
- **Low contrast** small text in both themes (see ratios above).
- **Font leak.** Career tabs and palette rows render in Arial because buttons do not inherit the font (computed).
- **Orphan cards.** 3 projects and 5 skill groups in 2-col grids leave holes.
- **Metaphor overload.** Hero, whoami, git log, curl and JSON labels repeat one joke, and the form that says `POST` only opens a mail client. Non-engineers must decode labels.
- **AI / template cliches:** traffic-light terminal window, typewriter role, looping tech marquee, near-black plus glow blobs plus grain, pulsing green dot, outlined display name, numbered `01-04` principle cards, pill-tag clouds, four-stat row, language proficiency bars.
- **RTL risk if copied.** Terminal, git ASCII and outlined Syne have no Hebrew equivalent; the CSS uses physical `left/right` throughout.
- **Unverified:** whether stat figures are accurate; contact form behaviour (not submitted; the mail-client note is the page's own text); Safari and Firefox rendering; avatar being AI-generated (visual impression).
