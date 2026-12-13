# avi-koenig.dev

Avi Koenig's portfolio, rebuilt from scratch in the "H · Working Drawing" design.

This branch (`rebuild`) starts from an empty tree. The site is built phase by phase, each a PR into `rebuild`; production stays on `main` until a separate cutover. Why: [ADR 0005](docs/adr/0005-rebuild-from-scratch-on-a-wiped-branch.md). What: [issue #33](https://github.com/Avi-E-Koenig/personal-site-mk2/issues/33).

- `design/`: the design reference (the `direction-h-en` prototype, design reviews, build brief). Reference only, never built or linted.
- `docs/adr/`: architecture decisions. `CONTEXT.md`: the domain glossary.

## Stack

Next.js 16 (App Router, static prerendering), React 19.2, TypeScript strict, next-intl (English only, see [ADR 0007](docs/adr/0007-english-only-i18n-ready.md)), plain CSS with CSS Modules.

## Commands

Node 24 (`.nvmrc`). `npm ci` also installs the pre-push hook.

| Command                                                    | What it does                                                                                           |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run dev`                                              | dev server                                                                                             |
| `npm run build && npm start`                               | production build and server (what every check runs against)                                            |
| `npm run lint` / `lint:css` / `typecheck` / `format:check` | ESLint, Stylelint, `tsc`, Prettier                                                                     |
| `npm test`                                                 | Vitest unit tests                                                                                      |
| `npm run test:e2e`                                         | Playwright journeys (3 engines), security headers, axe per theme                                       |
| `node scripts/sweep.mjs <url> 'main > *'`                  | responsive sweep: widths, short screens, zoom, browser text size                                       |
| `node scripts/axe.mjs <url> [--theme=dark] [--click=…]`    | axe on one page in one state                                                                           |
| `node scripts/figma-diff.mjs <base-url>`                   | pixel diff against the prototype (same route, width, theme)                                            |
| `node scripts/contrast.mjs`                                | contrast of the token pairs, both themes ([ADR 0008](docs/adr/0008-foundations-tokens-theme-shell.md)) |
| `node scripts/commit-audit.mjs`                            | commit check: one concern, scope, "why" body                                                           |

What runs where (pre-push, CI) and why: [ADR 0006](docs/adr/0006-rebuild-tooling.md).
