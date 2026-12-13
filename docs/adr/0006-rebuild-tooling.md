# Rebuild tooling: Next 16 skeleton, checks in the repo, every PR gated

**Status:** accepted; superseded in part by [0011](0011-cut-over-rebuild-replaces-main.md) (PRs, CI and the audit's base now target `main`)

The rebuild (ADR 0005) gets its toolchain before any UI, so every later PR is checked from its first commit. The checks live in the repo, so the builder, the reviewer and CI run the same ones. They are the checks verified in PR #31 (ADR 0004), adapted to the new tree: no Tailwind, `design/` instead of `design-research/`, and `rebuild` as the integration branch.

| Check                                                                                    | Where it runs                                                 | What it guards                                                                                                                |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| ESLint, Stylelint, `tsc`, Vitest, Prettier (changed files), `scripts/commit-audit.mjs`   | pre-push hook (`scripts/pre-push.sh`) and the `static` CI job | code style, types, unit tests, one concern per commit with a "why" body                                                       |
| Playwright journeys (Chromium, Firefox, WebKit), security headers + axe per page × theme | `e2e` CI job, `npm run test:e2e` locally                      | pages render, production headers, WCAG 2.0–2.2 A/AA + axe best practices                                                      |
| `scripts/sweep.mjs`                                                                      | `sweep` CI job (one job per page), by hand                    | no sideways scroll or covered controls from 320 to 1920px, short screens, 200%/400% zoom, 12–32px browser text, three engines |
| `scripts/axe.mjs`                                                                        | by hand                                                       | one page in one state, for states the suite doesn't script                                                                    |
| `scripts/figma-diff.mjs` + `figma-rows.mjs`                                              | by hand, per visual phase                                     | pixel diff against the prototype in `design/direction-h-en` (same route, width, theme)                                        |

CI runs on every PR into `rebuild` (`.github/workflows/pr-checks.yml`) against `next build && next start`, and every job blocks the merge from day one. There is nothing to report-only: the tree starts empty.

## Decisions inside the setup

- **Versions.** Next 16.5.1 and eslint-config-next 16.5.1 are pinned exactly (the spec names that release). React and React DOM stay on 19.2.x (`~19.2.9`), as the spec says. TypeScript stays on 5.9 because eslint-config-next 16.5.1 accepts `<6.1`. ESLint stays on 9 even though it is out of support: eslint-config-next's React, import and jsx-a11y plugins don't accept ESLint 10 yet. Revisit both when eslint-config-next moves.
- **Only the dependencies listed in spec #33.** No `clsx`, no `next-themes`, no Tailwind or PostCSS.
- **The reference folder is outside every tool.** `design/` is excluded from Prettier (`.prettierignore`), ESLint (`globalIgnores`), Stylelint (`ignoreFiles`), TypeScript (`exclude`) and Vitest (`exclude`). Next never builds it because it isn't under `app/`. The prototype stays byte-identical to what Avi approved.
- **Vitest runs in Node, with no component-test setup** (Avi, after the PR #35 review). Spec #33 has two unit seams: the content → diagram model (a pure function) and the résumé route handler (only the outbound fetch mocked). It has no component seams, because the running site is tested through Playwright. So there is no jsdom, no Testing Library, no render helper and no mocks for `next/font` or `next/navigation`: code nothing uses would still have to be explained. If a component test is wanted later, re-add jsdom, Testing Library and `@vitejs/plugin-react`. Then mock `next/font/google` with one loader per font (Vitest 5 checks mocked exports by name, so a catch-all Proxy fails), stub the `next/navigation` hooks, and inline `next-intl` (`server.deps.inline`), whose extensionless `next/navigation` import Node's loader rejects. All of that was tried and verified in PR #35 (git history).
- **`passWithNoTests` until phase 3.** The spec has two unit seams (content → diagram model, the résumé route handler). Neither exists yet, and Vitest fails an empty run, which would block every push. The option is removed when the first test file lands.
- **The theme helper emulates the system colour scheme.** Both the prototype and the site follow `prefers-color-scheme` when no choice is stored, so `colorScheme: 'dark'` gives the same first-visit theme on both sides. axe runs once per theme this way. Phase 1 adds the stored choice and its own journey test.
- **axe through `@axe-core/playwright`** inside the Playwright suite, with the same tag set as `scripts/axe.mjs`. There are no waivers; a new one needs Avi's approval and names the rule, the node and the phase that removes it.
- **Security headers** ship in the skeleton: a strict same-origin CSP plus the usual hardening headers, in `next.config.ts`. `'unsafe-inline'` covers scripts and styles because pages are prerendered without a per-request nonce. The Vercel toolbar's sources are added only when `VERCEL_ENV=preview`. An e2e test checks the production set, including that the toolbar sources are absent.
- **commit-audit mapped to this tree.** `lib/`, `content/` and `i18n/` are logic modules (MIXED when more than one is touched). `app/`, `components/`, styles and `messages/` are UI slices. The default base is `origin/rebuild`, falling back to `origin/main`.
- **simple-git-hooks** over husky: no runtime and no hooks folder. `npm ci` installs the hook through `prepare`. Bypass (`--no-verify`, `SKIP_SIMPLE_GIT_HOOKS=1`) is Avi's call only.
- **CI.** Actions at their Node 24 majors. Playwright browsers cached by Playwright version. The sweep is a per-page matrix and uploads `.shots/` with `include-hidden-files: true`, because upload-artifact skips dot folders.

## Considered Options

- **Run Playwright, axe and the sweep in pre-push**: rejected, minutes per push; they run per PR instead.
- **A dummy unit test instead of `passWithNoTests`**: rejected, the spec allows only two unit seams and a placeholder test checks nothing a user sees.
- **ESLint 10**: rejected for now, eslint-config-next's plugins don't support it.
- **Screen-reader runner (Orca)**: not added here. Phase 3 brings the scripted runner with the diagram interactions.
