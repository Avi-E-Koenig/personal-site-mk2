# Foundations: tokens, theme, type and the page shell

**Status:** accepted

Phase 1 of the rebuild lays down what every page shares, ported from the approved prototype (`design/direction-h-en/style.css`): the design tokens in light and dark, fonts and type scale, focus styles, the theme script and toggle, the skip link, and the header and footer. The 404 page (`app/global-not-found.tsx`) renders the same shell.

## Decisions

- **Tokens are copied from the prototype's stylesheet**, not read off images or Figma (`styles/tokens.css`), with the design's names: paper, surface, ink, soft, rule, line, forest, forest-ink, on-forest, deep, deep-ink, deep-soft, deep-line, signal, signal-deep.
- **Owner-approved deviation: dark `--forest` is #338061, not #2a6a51.** The hub node and legend swatch are non-text UI (WCAG 1.4.11) and need 3:1 against the surface: #2a6a51 reaches 2.46:1, #338061 reaches 3.30:1. White text on it stays at 4.77:1. Every other value is the prototype's.
- **Owner-approved deviation (phase 3, PR #39): the hub flow card's secondary text is `--on-forest` (white) in both themes, not the prototype's #d8e8e0.** #d8e8e0 is 3.76:1 on the dark forest, below 4.5:1 for 15px text; white is 4.77:1 (8.07:1 light). Avi chose white in both themes so the card matches the SVG hub, which already uses `--on-forest`.
- **`--rule` hairlines are decorative.** Card and section boundaries are carried by text and spacing. Where a border has to be seen (hover or focus on a card), it uses `--line`, which passes 3:1.
- **Dark mode.** `html.dark` applies the dark set, `html.light` forces light, and with no class the OS setting decides (`prefers-color-scheme`). The dark values are written twice (for the class and for the media query) because CSS can't share one block between them. `light-dark()` would remove the duplication, but with no fallback an unsupported browser loses every colour.
- **Theme script and storage.** An inline script in `<head>` reads `localStorage['avi-koenig:settings']` (one JSON object for all settings) and adds the class before the body paints, so there is no flash of the wrong theme. A stored theme is used only if it is `light` or `dark`; anything else (missing, invalid, broken JSON, blocked storage) means the system theme. Saving merges over what is stored and keeps keys it doesn't know. The script is ES5 and duplicates a few lines of `lib/theme.ts`, because it runs before any bundle. The CSP already allows inline scripts (ADR 0006).
- **The toggle** (`components/ThemeToggle`) is a client component built on `useSyncExternalStore`: it re-renders when the `<html>` class or the OS setting changes, with no state copied in an effect. Its accessible name states the action ("Switch to dark theme"). The server can't know the theme, so the button renders `hidden` and appears once JavaScript runs, which is also when it starts to work (as in the prototype).
- **Mobile first, breakpoints in em.** The prototype is written desktop-first with `max-width` queries at 1100px and 900px. Here the base is the small-screen layout, and `(width > 56.25em)` / `(width > 68.75em)` add the wider ones. Range syntax keeps the prototype's boundaries exact (900px itself is still the small layout), and em follows the browser's text size.
- **Fluid headings.** h1 and h2 scale with `clamp()` between the prototype's mobile size at 375px and its desktop size at 1200px (h1 38 → 64px, h2 30 → 40px), and stop there. The prototype steps at breakpoints instead, so between 375px and 1200px heading sizes differ from it on purpose (spec #33: fluid type, capped). Smaller text keeps the prototype's two steps, in rem.
- **px where text size must not change them:** page margins (`--margin` 20 → 48px), button and header padding. At 200% text on a 320px screen, rem margins would squeeze the content.
- **Fonts** are self-hosted through next/font: Frank Ruhl Libre 500, IBM Plex Sans 400/500/600, IBM Plex Mono 400, Latin subset, `display: swap` with metric-adjusted fallbacks. Three preloaded files cover every weight. Lighthouse measures CLS 0.
  - Plex Mono comes from `next/font/google`, which downloads it at build time.
  - **Plex Sans is a committed file loaded with `next/font/local`** (`app/fonts/`, OFL licence beside it), added in phase 2. Google picks the file by user agent, and next/font asks as Chrome 104. It gets a compatibility build whose 500 and 600 weights Chromium draws about 5% wider than the current file; Firefox and WebKit draw both alike. Bold lines then wrapped differently from the prototype (Experience 22px taller at 1440). The committed file is the one Google serves a current Chrome (v23, one variable file for weights 400–600), so all three engines match the prototype. Update it by fetching the Latin file from Google's CSS with a current browser user agent.
  - **Frank Ruhl Libre 500 is committed the same way** (addendum, phase 4, `fix/frl-font`). The file `next/font/google` received drew about 1% wider in Chromium only: Home's h1 measured 604px against the prototype's 600px, and the case study's h1 wrapped to three lines where the prototype has two. Two of Google's current v23 files are committed. The Latin one is preloaded. The Latin Extended one is loaded under Google's own `unicode-range`, not preloaded, so a browser fetches it only for a page that uses one of its characters. Today that's ₪ (U+20AA) on the case study, and Google's CSS also draws ₪ from this file. Its CSS variable comes first in `--serif` and it has no fallback face. Otherwise a character in its range would stop at the Latin face's metric-adjusted Times New Roman fallback, which has ₪ on Windows. After the change, Chromium, Firefox and WebKit draw Home's headings at the prototype's widths, and ₪ draws from FrankRuhlLibre-Medium (Chromium CDP). The preloads are the same three files.
- **Focus.** One rule for everything: a 2px `--signal` outline, offset 2px (3px on links). Every hover effect also applies on `:focus-visible`. Inside the dark band, `--signal` is swapped for `--signal-deep`, so the ring passes 3:1 there too. `<main>` (the skip link's target, `tabindex="-1"`) shows no ring because it isn't a control.
- **The header nav has four items: Work, Mindset, Résumé, Contact** (Avi). Services stays hidden until its page exists. Linking it to an unrelated section would say the wrong thing about where it goes (WCAG 2.4.4). Résumé links to `/resume.pdf`, which the phase 4 route handler serves; until then it returns 404. Work is marked `aria-current="page"` on case studies. On Home the items are section links, so none is current.
- **Shared shell.** `app/SiteShell.tsx` renders the document (fonts, theme script, skip link, header, `<main id="main">`, footer) for both the `[locale]` layout and the global 404, which bypasses that layout. It lives under `app/` because it renders `<html>` and `<head>`.
- **Components move to phase 2** (monitor and Avi). Button, SectionHeader and Metric land with the first Home section that uses them, so each is verified live (axe, keyboard, pixel diff) in the PR that adds it.
- **Favicon:** the old site's icon (`app/favicon.ico`, from git history). The prototype has none.

## Contrast (both themes)

Measured with `node scripts/contrast.mjs`, which reads `styles/tokens.css`, so the table can't drift from the stylesheet. The band's own colours are the `--band-*` tokens (phase 2); `components/home/Featured.module.css` redefines the colour tokens with them inside the band.

| Pair                       | Use                                                           | Min   | Light                     | Dark                      |
| -------------------------- | ------------------------------------------------------------- | ----- | ------------------------- | ------------------------- |
| `ink` on `paper`           | body text                                                     | 4.5:1 | 14.25 (#1a2122 / #eef0ec) | 14.76 (#e5ebe8 / #121917) |
| `ink` on `surface`         | text on cards and figures                                     | 4.5:1 | 15.47 (#1a2122 / #f8f9f6) | 13.03 (#e5ebe8 / #1b2522) |
| `soft` on `paper`          | secondary text, metadata                                      | 4.5:1 | 7.03 (#475254 / #eef0ec)  | 8.51 (#a9b6b2 / #121917)  |
| `soft` on `surface`        | secondary text on cards                                       | 4.5:1 | 7.63 (#475254 / #f8f9f6)  | 7.51 (#a9b6b2 / #1b2522)  |
| `forest-ink` on `paper`    | links                                                         | 4.5:1 | 7.04 (#1f5a43 / #eef0ec)  | 9.61 (#8ecbaf / #121917)  |
| `forest-ink` on `surface`  | links on cards                                                | 4.5:1 | 7.64 (#1f5a43 / #f8f9f6)  | 8.48 (#8ecbaf / #1b2522)  |
| `on-forest` on `forest`    | primary button text, hub node and hub flow card text          | 4.5:1 | 8.07 (#fff / #1f5a43)     | 4.77 (#fff / #338061)     |
| `signal` on `paper`        | metrics, outcome phrases                                      | 4.5:1 | 5.17 (#b23c0a / #eef0ec)  | 6.17 (#f0743a / #121917)  |
| `signal` on `surface`      | outcome phrases on cards                                      | 4.5:1 | 5.61 (#b23c0a / #f8f9f6)  | 5.44 (#f0743a / #1b2522)  |
| `signal` on `paper`        | focus ring (1.4.11)                                           | 3:1   | 5.17 (#b23c0a / #eef0ec)  | 6.17 (#f0743a / #121917)  |
| `signal` on `surface`      | focus ring on cards (1.4.11)                                  | 3:1   | 5.61 (#b23c0a / #f8f9f6)  | 5.44 (#f0743a / #1b2522)  |
| `line` on `paper`          | diagram lines, node borders, hover/focus card border (1.4.11) | 3:1   | 3.83 (#6f7b78 / #eef0ec)  | 5.16 (#7f8d89 / #121917)  |
| `line` on `surface`        | diagram lines on figures (1.4.11)                             | 3:1   | 4.16 (#6f7b78 / #f8f9f6)  | 4.55 (#7f8d89 / #1b2522)  |
| `forest` on `surface`      | hub node, legend swatch (1.4.11)                              | 3:1   | 7.64 (#1f5a43 / #f8f9f6)  | 3.30 (#338061 / #1b2522)  |
| `deep-ink` on `deep`       | band: text                                                    | 4.5:1 | 13.15 (#e5ebe8 / #12261e) | 10.81 (#e5ebe8 / #1a362c) |
| `deep-soft` on `deep`      | band: secondary text                                          | 4.5:1 | 8.05 (#a9bdb5 / #12261e)  | 6.61 (#a9bdb5 / #1a362c)  |
| `band-link` on `deep`      | band: links                                                   | 4.5:1 | 8.56 (#8ecbaf / #12261e)  | 7.03 (#8ecbaf / #1a362c)  |
| `signal-deep` on `deep`    | band: focus ring (1.4.11)                                     | 3:1   | 5.50 (#f0743a / #12261e)  | 4.52 (#f0743a / #1a362c)  |
| `deep-line` on `deep`      | band: lines (1.4.11)                                          | 3:1   | 3.01 (#5d7068 / #12261e)  | 3.49 (#6f8a7f / #1a362c)  |
| `deep-ink` on `band-paper` | band: text on node cards                                      | 4.5:1 | 11.93 (#e5ebe8 / #182e25) | 11.93 (#e5ebe8 / #182e25) |

All pairs pass.

## Considered Options

- **next-themes**: rejected (spec #33). A dozen lines of inline script do the job without a dependency.
- **`light-dark()` for the dark set**: rejected for now; no fallback in browsers without it.
- **A plain string in localStorage**: rejected. One settings object with merge-on-read lets later settings be added without new keys or migrations.
- **Keeping the prototype's fixed heading steps**: rejected (spec #33 asks for fluid, capped type). The difference shows in the pixel diff between breakpoints.
