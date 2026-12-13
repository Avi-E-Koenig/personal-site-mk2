# serhatdundar.com

Measured live 2026-12-12 at 1440x900 and 390x844 (Chromium, Linux). A Hugo 0.145 blog on the stock **PaperMod** theme (footer credits it). The layout is the theme's; the owner's own design decision is the **artwork**. Read it as "template + one strong curatorial idea".

## Analysis

| Topic | Finding |
|---|---|
| Visual identity | Grayscale UI, all colour supplied by 19th-century public-domain paintings (Kobayashi Kiyochika, Johan Barthold Jongkind, Lesser Ury) used as post covers. [fold](../screenshots/serhatdundar/serhatdundar-desktop-fold.png) |
| Palette, light | list bg `#F5F5F5`, card/post bg `#FFFFFF`, text `#1E1E1E`, secondary `#6C6C6C`, tertiary `#D6D6D6`, border `#EEEEEE`. No accent colour. |
| Palette, dark | bg `#1D1E20`, card `#2E2E33`, text `#DADADB`, secondary `#9B9C9D`, tertiary `#414244`, border `#333333` |
| Gradients | None |
| Typography | One system stack (`-apple-system, BlinkMacSystemFont, "segoe ui", Roboto...`), no webfont, no pairing. The Ubuntu face in our screenshots is this machine's fallback; Mac/Windows visitors see SF / Segoe. |
| Scale | Page H1 40/700, hero H1 34/700, card title and logo 24/700, prose 18/28.8, nav 16, excerpt 14/22.4, meta 13, footer 12 |
| Hierarchy | Clear within a card (image, title, 2-line excerpt, meta). Absent across cards: 20 equal-weight items. |
| Layout/grid | Single 720px column inside a 1024px nav; no multi-column grid. Covers are 670px wide inside cards. |
| Whitespace | One token `--gap`: 24px, 14px at <=768px; drives card padding, card spacing and nav gaps |
| Hero | 320px min-height block (260 mobile): "Hi there" + wave emoji, "Welcome to my blog", 6 icon links. No role or value statement. |
| Navigation | 60px, **static** (scrolls away). Avatar + "Home" + theme toggle at start, 6 lowercase links at end. Active = weight 500 + 2px underline. |
| Cards | `--entry` bg, 1px border, 8px radius, 24px padding, no shadow. Whole card clickable via an absolutely positioned link. |
| Project showcase | [/projects](../screenshots/serhatdundar/serhatdundar-projects.png) reuses the blog card: product screenshot, name, truncated text, date, "1 min". No role, stack or outcome. |
| Experience | None. No about/resume page in the nav. |
| Backgrounds/textures | Flat; texture comes only from paint and paper grain in the covers |
| Borders/shadows/depth | Hairline border + slight tone step (`#F5F5F5` to `#FFFFFF`). No shadows. |
| Animation | No entrance, scroll or ambient animation. Only transitions: press scale .1s, back-to-top fade `opacity .8s linear` |
| Hover | **None on cards or nav** (computed styles identical before/after hover). Code copy button and heading anchors appear on hover (from CSS; not visually captured). |
| Press | `.post-entry:active { transform: scale(.96) }` - [pressed card](../screenshots/serhatdundar/serhatdundar-card-active.png) |
| Iconography | Feather-style 2px stroke outline SVGs, `currentColor`; moon/sun swap |
| Dark/light | `.dark` class on body; defaults to OS, override stored in `localStorage["pref-theme"]`. Switch is instant, no transition. [dark](../screenshots/serhatdundar/serhatdundar-dark-cards.png) |
| Reduced motion | Verified: press scale becomes `none`; anchor scrolling drops `smooth` (from source) |
| Responsive | One main breakpoint, 768px. No hamburger: nav wraps to a second row that scrolls sideways (395px content in 362px). |

### Why desktop (11886px) is taller than mobile (7959px)
Not a bug. Both show the same 20 posts in one column, and covers are `width:100%; height:auto` at a fixed 1200x628 ratio. The **wider** column makes each cover taller:

| | Desktop | Mobile |
|---|---|---|
| Cover | 670 x 351 | 332 x 174 |
| Card height | 537-569 | 331-393 |
| 20 cards total | 10805 | 7116 |

Covers alone add 177px x 20 = ~3540px, about 90% of the 3927px difference. The rest is larger gaps, padding and hero, partly offset by extra title wrapping on mobile.
**Lesson:** full-width media in a single column wastes desktop space. Cap media height or put it beside the text at `lg`.

## Elements

### 1. Curated art as the only colour
- **Screenshot:** [cards](../screenshots/serhatdundar/serhatdundar-cards.png), [dark](../screenshots/serhatdundar/serhatdundar-dark-cards.png)
- **Description:** Neutral UI; every post gets a public-domain painting cropped to 1200x628, 8px radius, lazy-loaded.
- **Why it works:** A small set of artists gives cohesion, and it signals taste where most dev blogs use stock or AI art. Muted pigments suit both themes.
- **How to adapt:** Keep the principle (neutral chrome, one image family), not the paintings. Give each case study a cover from one system in Avi's domain: technical line drawings, e.g. a CNC nesting layout for `factory-mes`, an order-flow diagram for `realtime-orders`. Inline SVG on theme tokens handles dark mode. Keep text out of the art so EN/HE share one asset; mirror only directional flows.
- **Complexity:** M (the cost is making the art)
- **Compatible with:** hairline cards, monochrome UI, editorial type. **Clashes with:** gradient/glow backgrounds, a loud accent, tech-logo walls.

### 2. Artwork credits page
- **Screenshot:** [artwork](../screenshots/serhatdundar/serhatdundar-art.png)
- **Description:** A nav-level page naming the source (artvee.com), licence and artists.
- **Why it works:** Turns decoration into a stated point of view.
- **How to adapt:** A one-line colophon in the footer ("Built with Next.js, set in Inter and Heebo, source on GitHub") in both locales. Not a nav item.
- **Complexity:** S
- **Compatible with:** quiet footers, editorial layouts. **Clashes with:** dense multi-column footers.

### 3. Archive as a year/month ledger
- **Screenshot:** [archives](../screenshots/serhatdundar/serhatdundar-archives.png)
- **Description:** Year (27/700) with a small raised count, month (21/700) in a 200px column, then title (18.7/400) over 14px meta. Flex rows, 1px rules between months, 2px between years; stacks on mobile.
- **Why it works:** The most scannable page on the site: time on one axis, content on the other, no cards.
- **How to adapt:** Use as the experience timeline on `/resume`, which currently centres on a PDF: period in the first column, role + one-line outcome in the second. CSS grid follows `dir` automatically. Wrap date ranges in `<bdi dir="ltr">`.
- **Complexity:** S
- **Compatible with:** hairline rules, hanging labels (see magnusmanske). **Clashes with:** boxed cards, dot-and-line timelines.

### 4. Count superscripts
- **Screenshot:** [tags](../screenshots/serhatdundar/serhatdundar-tags.png)
- **Description:** Each tag chip carries a small raised count ("security 7", "rails 6").
- **Why it works:** Shows depth honestly; no skill bars.
- **How to adapt:** Derive stack chips from `content/case-studies.ts` with the number of case studies using each ("TypeScript 4" style; compute it, never hardcode). Link to a filtered list. Keep `dir="ltr"` on the tech name. Only worth it while counts vary.
- **Complexity:** S (static), M (with filtering)
- **Compatible with:** mono labels, ledgers. **Clashes with:** logo grids, percentage bars.

### 5. Press feedback on whole-card links
- **Screenshot:** [pressed](../screenshots/serhatdundar/serhatdundar-card-active.png), [hover, unchanged](../screenshots/serhatdundar/serhatdundar-card-hover.png)
- **Description:** A stretched link covers the card; `:active` scales it to .96 over .1s.
- **Why it works:** Immediate tactile response, especially on touch where hover does not exist.
- **How to adapt:** Use `active:scale-[.99]` (.96 on a 720px card moves 14px per side, too much) and **add** the missing hover state: border to accent. Use `motion-reduce:transform-none`, and make the headline the real link with a stretched `::after` plus a focus ring.
- **Complexity:** S
- **Compatible with:** flat bordered cards. **Clashes with:** tilt or lift-shadow hovers; pick one.

### 6. Meta line
- **Screenshot:** [cards](../screenshots/serhatdundar/serhatdundar-cards.png)
- **Description:** 13px secondary text, middle-dot separators: date, read time, author.
- **Why it works:** Lets the reader judge effort before clicking.
- **How to adapt:** On case studies use facts that matter: "Sole developer · ~18 months · ~50 users" (all from the existing `factory-mes` copy). Render items as flex children with separators, not one concatenated string, so bidi ordering stays right.
- **Complexity:** S
- **Compatible with:** everything here. **Clashes with:** badge rows repeating the same facts.

### 7. Collapsible numbered contents
- **Screenshot:** [open](../screenshots/serhatdundar/serhatdundar-post-toc-open.png), [post](../screenshots/serhatdundar/serhatdundar-post.png)
- **Description:** Native `<details>`, closed by default, `#F5F5F5` box, 8px radius, nested headings.
- **Why it works:** Zero JS, accessible, out of the way.
- **How to adapt:** On mobile case-study pages, collapse Situation / Approach / Outcome / Stack jump links into `<details>`; on desktop show them as a sticky inline-start rail. Only if studies get their own long pages.
- **Complexity:** S
- **Compatible with:** long-form pages. **Clashes with:** short cards, accordion-heavy layouts.

### 8. Scrollable mobile nav that remembers position
- **Screenshot:** [scrolled](../screenshots/serhatdundar/serhatdundar-mobile-nav-scrolled.png), [rest](../screenshots/serhatdundar/serhatdundar-mobile-fold.png)
- **Description:** `overflow-x:auto` row; `scrollLeft` is stored in localStorage and restored on the next page (verified: 33 saved, 33 restored).
- **Why it works:** All destinations visible with no hamburger tap; position survives navigation.
- **How to adapt:** Viable for the site's 6 links. Add an edge-fade mask as a scroll cue, and call `scrollIntoView({inline:'nearest'})` on the active link rather than storing `scrollLeft`, which is negative in RTL.
- **Complexity:** S
- **Compatible with:** simple top bars. **Clashes with:** bottom tab bars, overlay menus.

## Weaknesses
- **Template look.** Stock PaperMod: the hero, icon row, cards and back-to-top button are recognisable theme defaults. Do not borrow the layout.
- **Empty hero.** "Hi there [wave] / Welcome to my blog" is the dev-site cliche and says nothing about who he is. Avi's "Hi! I'm Avi Koenig" is close to this; lead with the claim instead.
- **No hierarchy across posts.** 20 same-size cards over 11886px; only about one and a half fit a viewport.
- **No hover feedback** on cards or nav links.
- **Focus is suppressed:** theme toggle and back-to-top use `outline:0`; computed focus style on the toggle has no outline or shadow.
- **Art is unrelated to content,** so covers do not help tell posts apart by topic, and the pattern is weak for portfolio proof.
- **Sloppy details:** some alt text names a different painting from the file (the "Taro Inari shrine" image is labelled as a Jongkind); `og:image` still holds the theme's unfilled placeholder; heading numbers in the sampled post jump from "1.2" to "2 / 1".
- **Image weight:** ~2.0MB of covers if fully scrolled (lazy-loaded); the two heaviest are 348KB and 314KB.
- **Projects read as blog posts;** "1 min" is meaningless there.
- **Mobile nav has no scroll cue;** "artwork" is just clipped.

Not verified: Lighthouse scores, screen-reader behaviour, rendering in SF/Segoe.
