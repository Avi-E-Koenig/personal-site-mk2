# Redesign quality tooling: Vitest, Playwright + axe, sweep and a pre-push gate

**Status:** superseded in part by [0005](0005-rebuild-from-scratch-on-a-wiped-branch.md)

The redesign ("H · Working Drawing") is built phase by phase into `experimental/redesign`, and each phase must pass the quality bar in `design-research/build-briefing.md`. The checks live in the repo so every phase, and every reviewer, runs the same ones:

| Check                                                                                                           | Where it runs                                                                                | What it guards                                                                                                                |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| ESLint, Stylelint, `tsc`, Vitest, Prettier (changed files), `scripts/commit-audit.mjs`                          | pre-push hook (`scripts/pre-push.sh`, installed by simple-git-hooks) and the `static` CI job | code style, types, unit/integration tests, one concern per commit with a "why" body                                           |
| Playwright journeys (Chromium, Firefox, WebKit) + axe per page × theme and with the mobile menu open (Chromium) | `e2e` CI job, `npm run test:e2e` locally                                                     | navigation, theme persistence, WCAG 2.0–2.2 A/AA + axe best practices                                                         |
| `scripts/sweep.mjs`                                                                                             | `sweep` CI job, by hand                                                                      | no sideways scroll or covered controls from 320 to 1920px, short screens, 200%/400% zoom, 12–32px browser text, three engines |
| `scripts/axe.mjs`                                                                                               | by hand                                                                                      | one page in one state (menu open, form filled), the states the suite doesn't script                                           |
| `scripts/figma-diff.mjs` + `figma-rows.mjs`                                                                     | by hand, per visual phase                                                                    | pixel diff against the HTML prototype (same routes, widths, themes) or Figma frame PNGs                                       |

CI runs on every PR into `experimental/redesign` (`.github/workflows/pr-checks.yml`), against `next build && next start`, so results are visible on the PR. Playwright, axe and the sweep are too slow for pre-push.

## Decisions inside the setup

- **Vitest under Next.** `next/font` only works inside Next's compiler, so `test/setup.ts` mocks `next/font/google` with a loader that returns stable `className`/`variable`/`style` values. `next/navigation` hooks need the App Router context: the setup keeps the real module (next-intl imports other exports from it) and stubs `usePathname`, `useRouter`, `useSearchParams` and `useParams`. `next-intl` is inlined (`server.deps.inline`) because its ESM build imports `next/navigation` without an extension, which Node's loader rejects and which would bypass the mock. `test/render.tsx` (`renderWithProviders`) wraps components in `NextIntlClientProvider` (English messages) and `ThemeProvider`, like the layout.
- **axe through `@axe-core/playwright`** inside the Playwright suite, not a separate runner, with the same tag set as the desktop `axe.mjs`. Known violations are waived by rule + exact node in `e2e/a11y.spec.ts`, each naming the phase that removes it, so nothing else can slip through. Today: the EN/HE switcher's label-in-name failure (WCAG 2.5.3), removed with Hebrew in phase 0.
- **Sweep is report-only until phase 1** (Avi, 2026-12-13). Today's Tailwind screens are in px, so the site overflows at 20px and 32px browser text. The job still runs, uploads screenshots and posts its flags as PR annotations and a run summary; phase 1 moves the screens to em and removes `continue-on-error`.
- **The sweep takes a URL**, not a build folder: Next is served by `next start` (or a preview), so the desktop's static `serve.mjs` is only kept for the prototype in `figma-diff`.
- **commit-audit mapped to Next**: `lib/`, `content/`, `i18n/` are logic modules (MIXED when more than one is touched); `app/`, `components/`, styles and `messages/` are UI slices. `style` and `chore` commits are exempt from MIXED because a reformat is cross-cutting by nature. The default base is `origin/experimental/redesign`, falling back to `origin/main`.
- **simple-git-hooks** over husky: it adds no runtime and no hooks folder; `npm ci` installs the hook through the `prepare` script. Bypass (`--no-verify`, `SKIP_SIMPLE_GIT_HOOKS=1`) is Avi's call only.
- **Prettier baseline**: the config matches the code's existing style (no semicolons, single quotes, 100 columns), and the whole repo was formatted once in its own commit, so later diffs show only real changes. `design-research/` and `ai-context/` are left untouched.

## Considered Options

- **husky** for the hook: rejected, simple-git-hooks does the same with less.
- **Run Playwright/axe/sweep in pre-push**: rejected, minutes per push; they run per PR instead.
- **A Tailwind Stylelint plugin**: not on the approved list; allowing Tailwind's at-rules in `stylelint-config-standard` is enough.
- **Screen-reader runner (Orca)**: not re-created in this phase. Phase 3 ends with a screen-reader pass over the diagrams; if the scripted runner is re-created then, it gets its own commit and an entry here.
