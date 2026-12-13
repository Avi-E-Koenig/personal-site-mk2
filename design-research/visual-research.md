# Visual research

Cross-site findings from five references, studied in a real browser (or Figma) on 2026-12-12. Measurements per site: [reference-analysis.md](reference-analysis.md). Single ideas: [ui-inspiration-library.md](ui-inspiration-library.md). Our own site: [current-website-audit.md](current-website-audit.md).

## What the research says

1. **The most memorable reference uses the fewest effects.** magnusmanske.de has no cards, images or JavaScript. One strip of real DNA data gives it an identity nobody else could use. The lesson is to find Avi's equivalent, and the material exists: a factory system with CNC nesting, pallets and ERP write-back.
2. **The closest peer is the one to differ from.** cv.devjoys.com targets the same audience with a terminal, near-black and amber, and mono labels. It is well made, and it is also what a hiring manager now expects from a backend developer.
3. **A belief beats a greeting.** paduraru.com spends its largest type on what its owner thinks. Our site spends it on "Hi! I'm Avi Koenig".
4. **Structure can replace boxes.** Ledger rows, hanging labels and hairlines carry as much content as cards, with clearer hierarchy. Our cards differ from the page by a contrast of 1.04, so they add outlines without adding order.
5. **No reference helps with Hebrew.** None has an RTL version. A well-set bilingual site would stand out, and today our Hebrew falls back to a system font.

## Side by side

| | magnusmanske | devjoys | paduraru | serhatdundar | Figma comments | avi-koenig.dev today |
|---|---|---|---|---|---|---|
| Character | Lab notebook | Running backend | Friendly and plain | Stock blog theme | Quiet app UI | Clean, anonymous |
| Ground | Cool off-white | Near-black grid | White | White | Cool grey tint | Near-white |
| Accent | One blue, 4 data hues | Amber, green, cyan, rose | None | None; paintings supply color | Purple | Tailwind blue |
| Display type | Mono, 52px | Syne, 104px | System sans, 48px | System sans | Rubik, 24px | Inter, 44px |
| Containers | None | Cards almost everywhere | Two cards | Cards | Borderless cards | Cards everywhere |
| Proof of work | Fact list, links | Full case studies | One blog post | Blog posts | n/a | Case studies, not shown on Home |
| Motion | Link color only | Reveals, typing, marquee | Almost none | Press scale | Color only | Page fade |
| Dark mode | Yes, by OS | Default | No | Yes | No | Yes, ignores OS |
| Main risk | Faint text fails AA | Cliche and clutter | Thin on evidence | Template look | Very low contrast | Forgettable |

First views: [magnusmanske](screenshots/magnusmanske/magnusmanske-desktop-fold.png), [devjoys](screenshots/devjoys/devjoys-desktop-fold.png), [paduraru](screenshots/paduraru/paduraru-desktop-fold.png), [serhatdundar](screenshots/serhatdundar/serhatdundar-desktop-fold.png), [Figma](screenshots/figma/desktop-default.png), [current site](screenshots/current/current-desktop-fold.png).

Mobile: [magnusmanske](screenshots/magnusmanske/magnusmanske-mobile-fold.png), [devjoys](screenshots/devjoys/devjoys-mobile-fold.png), [paduraru](screenshots/paduraru/paduraru-mobile-fold.png), [serhatdundar](screenshots/serhatdundar/serhatdundar-mobile-fold.png), [Figma](screenshots/figma/mobile-default.png), [current site](screenshots/current/current-mobile-fold.png).

## Patterns to leave behind

Terminal windows, typed roles, glow blobs, tech marquees, floating widgets, fake telemetry (the devjoys footer latency is `Math.random()`), wave-emoji greetings, stock photos, and hover states that lower contrast.

## Method and limits

- Captured with `scripts/capture.mjs` at 1440x900 and 390x844 in Chromium on Linux. Sites that use system fonts look different on macOS and Windows.
- Safari, Firefox, real phones and screen readers were not tested.
- The brief's last URL was mistyped; the owner supplied magnusmanske.de.
- Figma was used read-only. What else it could do is in [design-system-proposal.md](design-system-proposal.md).
