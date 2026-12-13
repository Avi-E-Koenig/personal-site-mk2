# paduraru: paduraru.com (Stefan Paduraru, Head of Engineering)

Measured at 1440x900 and 390x844 (Chromium, Playwright), from computed styles, HTML and the shipped CSS. Static Eleventy v3.1.2 site with Tailwind. It uses the system font stack, so the screenshots show this Linux machine's fallback; macOS and Windows visitors see a different face.

## Analysis

**Visual identity.** Almost undesigned: white page, black bold text, one large friendly portrait. Personality comes from photo and first-person writing, not from UI.

![hero](../screenshots/paduraru/paduraru-hero.png)

**Palette**

| Role | Hex |
|---|---|
| Page | `#ffffff` |
| Body / h1 / nav | `#292524` / `#1c1917` / `#0c0a09` (warm stone) |
| Card description | `#475569` (cool slate) |
| Inner-page prose / headings | `#374151` / `#111827` (cool gray) |
| Footer gradient | `#1f2937` to `#030712`, vertical |

No accent colour. Body contrast 15.2:1, card description 7.6:1. Three neutral families (stone, slate, gray) are mixed, which looks accidental. The footer is the only gradient.

**Typography.** One family: `ui-sans-serif, system-ui`. No web fonts. h1 48/48px, 800, ls -1.2px (mobile 36/40); section h2 36/40, 700, uppercase; card h2 24/32, 700, uppercase; home prose 24/40; inner prose 20/36; nav 20/28 uppercase.

**Hierarchy.** Clear: statement, portrait, introduction, posts. Only about four sizes on the home page.

**Layout / grid.** 1024px container (992px content). Hero is two 496px columns; the h1 box is 349px wide. Cards are 448px with 32px between. Contact and About use 1248px, so width changes between pages.

**Whitespace.** 40px between intro paragraphs, 32px section padding. Home is only 1856px desktop, 2608px mobile. A full read takes seconds.

**Hero.** A belief ("I love building tech, people, and high-performing engineering teams.") in seven short lines beside a 496x496 portrait, radius 6, `shadow-lg`. No name, role or CTA in the hero; the name comes in the prose below.

**Nav.** Four centred uppercase words, 92px tall, no logo. Not sticky; scrolls away. Active: weight 600 plus a 4px bottom border. Hover: same border, instant (0s transition).

**Cards / containers.** Only the two post cards: white, radius 6, `shadow-md`, 208px image, 24px padding. Everything else sits directly on the page.

![cards](../screenshots/paduraru/paduraru-post-cards-rest.png)

**Project showcase.** None as a section. One blog post, "My Favourite Project", stands in.

**Experience presentation.** None structured. The About page tells it chronologically from 1999 in prose.

**Backgrounds / textures.** None. **Borders / depth.** Two soft shadows, no hairlines beyond a divider on Posts.

**Animation.** No entrance or ambient animation, no keyframes in use on the home page. Only footer icons transition: scale 1.1, .15s `cubic-bezier(.4,0,.2,1)`.

**Hover / micro-interactions.** Nav underline; card image to 75% opacity (instant); title text one shade lighter (`#44403c`); footer icon scales and turns `#78716c`.

**Iconography.** Three solid footer glyphs (GitHub, LinkedIn, RSS), a hamburger, a list icon in the article contents box, and a waving-hand emoji in the greeting.

**Dark / light.** Light only. With OS dark preference the background stays white (verified).

**Responsive.** Two columns become one at 640px; nav swaps to a hamburger at 768px. Mobile hero text is centred. No horizontal overflow.

![mobile](../screenshots/paduraru/paduraru-mobile-nav-open.png)

**Reduced motion.** No handling, and almost nothing to handle.

**Distinctive.** Belief as headline, big warm portrait, and a candid About page with a section titled "Failed dreams".

## Elements

### 1. Belief-statement headline
- **Screenshot:** ![](../screenshots/paduraru/paduraru-hero.png)
- **Description:** h1 is a first-person sentence, 48px / 800 / line-height 1, ls -1.2px, held to 349px so it stacks into seven lines (336px tall), vertically centred against the 496px portrait.
- **Why it works:** Says what he values before his job title. The narrow measure turns plain type into a shape.
- **How to adapt:** Replace "Hi! I'm Avi Koenig" with a position drawn from existing copy, e.g. "I understand the system before I change it." Keep name and role as a small line above. Use 56-64px with line-height 1.05 in Latin, about 1.15 in Heebo. Write the Hebrew line natively and set its own max-width; it will break differently.
- **Complexity:** S
- **Compatible with / clashes with:** Works with large portraits, hairlines, restrained palettes. Clashes with typewriter roles, outlined names, stat-first heroes.

### 2. Large portrait as the only visual
- **Screenshot:** ![](../screenshots/paduraru/paduraru-desktop-fold.png)
- **Description:** 496px square (half the content width), radius 6, soft shadow. Cool backdrop, real smile, crossed arms. WebP with JPEG fallback and explicit dimensions.
- **Why it works:** Trust at a glance. It carries the page, so nothing else needs decoration.
- **How to adapt:** Avi's photo is ~176px and reads as an avatar. Go to 320-400px. The orange shirt against the pale backdrop is a ready-made accent: sample a warm tone from it to replace or support the generic blue. Grid columns flip by themselves in RTL; avoid gaze pointing off-page.
- **Complexity:** S (M if a new photo is needed)
- **Compatible with / clashes with:** Works with statement type and flat backgrounds. Clashes with busy textures, glows, avatars elsewhere.

### 3. Thick underline nav state
- **Screenshot:** ![](../screenshots/paduraru/paduraru-nav-rest.png) ![](../screenshots/paduraru/paduraru-nav-hover.png)
- **Description:** Every link has a 4px bottom border. Inactive is white (invisible), active and hover are `#1c1917`. Space is reserved, so hover causes no shift.
- **Why it works:** Heavy, unambiguous, matches the 800-weight h1. Hover previews the active state.
- **How to adapt:** Thicken Avi's current 2px blue underline to 3-4px in the text colour. Use `border-transparent`, not white, so dark mode works. Grow with `scaleX` from the inline start, about 150ms (`transform-origin` left in LTR, right in RTL). Keep font weight constant: here the bold active state shifts links by up to 8px between pages (measured).
- **Complexity:** S
- **Compatible with / clashes with:** Works with text-only nav and bold type. Clashes with pill-style active states.

### 4. Unboxed introduction at reading size
- **Screenshot:** ![](../screenshots/paduraru/paduraru-intro-prose.png)
- **Description:** Four one-idea paragraphs at 24/40px, 40px apart, no card, no heading, one inline link.
- **Why it works:** Reads as a person talking. Size replaces the container.
- **How to adapt:** Best remedy for the current three bullet cards. Turn "Quick Snapshot" and "How I Work" into 3-4 sentences at 20-22px, max 65ch, with inline links to case studies and the resume. Heebo at the same size, line-height ~1.7.
- **Complexity:** S (mostly copy, in two languages)
- **Compatible with / clashes with:** Works with statement hero, hairlines. Clashes with card grids right beside it and tag clouds.

### 5. Candid story headings
- **Screenshot:** ![](../screenshots/paduraru/paduraru-about-story.png) ![](../screenshots/paduraru/paduraru-about-failed-dreams.png)
- **Description:** About page sections named "I've been around for a while", "Failed dreams", "Bending lights and colours", "IRL". 36px / 700 headings over 20/36 prose. Includes a maritime degree and an accident that ended that career.
- **Why it works:** Memorable and hard to copy. Headings alone tell the story.
- **How to adapt:** Rewrite Mindset headings as positions ("Behavior over elegance" already is one; "Understanding before changing" too) and cut generic ones. Consider one honest "what went wrong" paragraph per case study. Only Avi can supply that content; do not invent it.
- **Complexity:** M (writing)
- **Compatible with / clashes with:** Works with long-form editorial layouts. Clashes with bullet lists and icon-card grids.

### 6. Article layout with contents rail
- **Screenshot:** ![](../screenshots/paduraru/paduraru-article.png)
- **Description:** 280px tinted contents box beside a 920px column at 20/36px. Centred byline, date, "2 min read".
- **Why it works:** Standard, predictable; reading time sets expectations.
- **How to adapt:** For Mindset and case studies: a hairline contents rail (no tinted box), `sticky`, with the current section marked, shown only when there are 3+ headings. Text column max 65-70ch. Rail sits at inline start and flips in RTL.
- **Complexity:** M
- **Compatible with / clashes with:** Works with numbered sections, sticky asides. Clashes with a second sticky aside on the same page.

### 7. Compact post rows
- **Screenshot:** ![](../screenshots/paduraru/paduraru-posts-list.png)
- **Description:** On `/posts/` the same posts appear as rows: small thumbnail, title, date, one-line summary, no card.
- **Why it works:** Scans faster than cards and scales to any count. Better than the home version.
- **How to adapt:** Case-study index as full-width rows: headline, role, one outcome line, stack in muted text, hairline between rows, no thumbnails (the work is anonymised). Whole row is the link. Use logical padding and mirror the arrow in RTL.
- **Complexity:** S
- **Compatible with / clashes with:** Works with hairlines and metrics strips. Clashes with image-led card grids.

### 8. Short, static, fast home page
- **Screenshot:** ![](../screenshots/paduraru/paduraru-desktop-full.png)
- **Description:** Two screens tall on desktop. No web fonts, no animation library, 811-byte first-party JS, 57KB CSS uncompressed.
- **Why it works:** Nothing delays the message. Restraint fits a senior reader.
- **How to adapt:** Set a budget: home under ~2.5 screens, at most one ambient effect, details on inner pages. Analytics here is an extra third-party script, not counted above.
- **Complexity:** S
- **Compatible with / clashes with:** Works with editorial, type-led design. Clashes with marquees, floating widgets, scroll-driven scenes.

## Weaknesses

- **Looks like default Tailwind.** System font, white page, `shadow-md` cards, `rounded-md`. Little to remember apart from the photo.
- **Hero omits name, role and action.** A recruiter must scroll to learn who this is. No CTA anywhere on the home page.
- **No evidence.** No project list, metrics, stack or resume. Claims about teams are not backed up on the page.
- **Stock photography.** Rowers, meeting tables, payphones, notebooks. They fill the fold on inner pages and say nothing specific. The management article's banner visibly shows tiled "Unsplash+" watermarks. ![](../screenshots/paduraru/paduraru-article.png)
- **Line length.** About prose runs the full 1248px at 20px, roughly 100-120 characters per line. Ideal is 60-75.
- **Alignment drift.** h1 is inset 32px from the prose below it; cards are inset too; headings switch between left and centre; container width differs by page.
- **Mobile menu is inaccessible.** The toggle is a `div` with `aria-hidden="true"` and `tabIndex -1`, so keyboard and screen-reader users cannot open it (verified in the DOM). Opening pushes the page down.
- **Abrupt hovers.** Nav and card states change with no transition; dimming an image to 75% makes it look disabled.
- **"See all posts"** has no underline or hover style, so it does not read as a link.
- **Redundant links.** Image, title and "Read more" are three links to one page.
- **No dark mode**, and no structured experience for scanning.
- **AI / template cliches:** waving-hand greeting, "I love building..." phrasing, stock "teamwork" imagery, three-part list headline, image-title-read-more cards. It reads as a blog starter, not as AI-generated.
- **RTL:** no RTL support seen. The layout is simple enough to mirror, but uppercase styling has no Hebrew equivalent.
- **Unverified:** appearance on macOS/Windows system fonts; Safari and Firefox rendering; whether the watermarked image is licensed.
