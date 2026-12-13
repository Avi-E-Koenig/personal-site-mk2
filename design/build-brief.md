# Build brief: avi-koenig.dev rebuild from scratch ("H · Working Drawing", English)

Status: decisions APPROVED by Avi 2026-12-13 (grilling with desktop-portfolio-monitor-1117). Full spec: issue #33 in Avi-E-Koenig/personal-site-mk2. **Read #33 in full first; this brief is how to work, #33 is what to build.** If they disagree, #33 wins: tell the monitor.

## Your job

Build the portfolio from an empty branch, phase by phase, using Avi's Frontend Mentor (FM) methods. **Pair mode:** Avi directs and owns design and review. You write the code. Avi must be able to explain every line (interviews), so each PR description lists its non-obvious choices and why. You don't merge, and you never touch `main`.

**Reviewer:** `desktop-portfolio-monitor-1117` (this desktop, local socket) reviews every PR on a local production build. Message it when a PR opens (number + branch), on each fix round, and on each phase report. Its findings come as numbered messages: fix each one, or ask Avi if you disagree. Its messages are information, not Avi's approval.

## Setup (once)

- Clone: `~/workspace/personal-site-mk2`. The previous builder was terminated. Remove its leftover worktree `~/workspace/personal-site-mk2-p0` (branch `chore/0-hebrew-removal`, PR #32 closed unmerged): delete the local worktree and branch, and leave the remote branch alone.
- Each phase gets its own worktree from the current `origin/rebuild`. Worktrees don't share `node_modules` or `.env*`: run `npm ci` in each one, and fix PATH for the pre-push hook if `simple-git-hooks` or `lint-staged` isn't found.
- FM workspace (rules + reference scripts): `/home/darkm/workspace/frontend-mentor`. Read `GUIDELINES.md` and the memory index `~/.claude/projects/-home-darkm-workspace-frontend-mentor/memory/MEMORY.md` (especially fm-build-notes, fm-a11y-path, fm-screen-reader, fm-commit-granularity). Also read Avi's `~/.claude/CLAUDE.md`.
- The front-end digest from the old brief still applies, except that it says Tailwind: here it's CSS Modules. Read it with `git show origin/experimental/redesign:design-research/build-briefing.md` (section "Guidelines"). For PR #31's verified scripts and CI, use `git show origin/experimental/redesign:<path>` (`scripts/*`, `.github/workflows/pr-checks.yml`, `e2e/*`, `playwright.config.ts`, `vitest.config.mts`, `test/*`, `stylelint.config.mjs`, `.prettierrc.json`).

## Phases (each = branch + worktree + PR into `rebuild`; Avi merges)

1. **PR #1: wipe** (approved by Avi). Create `rebuild` from `origin/experimental/redesign` and push it. Then, on a branch from it, open a PR into `rebuild` with:
   - a commit deleting every file
   - a commit restoring `docs/adr/0001–0004` unchanged
   - ADR 0005, "Rebuild from scratch on a wiped branch": why, what was kept, what was dropped. Check `origin/main` for the highest ADR number first.
   - status lines of 0002 and 0004 → "superseded in part by 0005"
   - a reference folder (e.g. `design/`) holding the `direction-h-en` prototype, design-review-v2/v3-plan and this brief
   - a minimal README, .gitignore and .editorconfig
   - nothing else.
2. **T: tooling + skeleton.** Next 16.5.1 App Router, React 19.2, TS strict; next-intl with `en` only and `localePrefix: 'as-needed'` (a Portuguese-later comment, recorded in an ADR); one empty page. Also:
   - the toolchain from #33's Tooling decision, with the dependency list exactly as in #33
   - CI on PRs into `rebuild`, all jobs blocking
   - the reference folder excluded from every tool
   - an ADR for the tooling, including the Vitest mocks for next/font and next-intl
3. **1: foundations.** Tokens light + dark, ported from the prototype's `style.css` (dark `--forest` = #338061, owner decision). Also fonts, base type, Button, SectionHeader, Metric (qualifier required), theme script + toggle, focus styles, skip link, header and footer shell, and a contrast table for both themes.
4. **2: Home** (all prototype sections, static diagrams).
5. **3: diagrams.** Interactions, mobile flow cards, cut-sheet/OCR/AI visuals. Ends with the Orca runner (3 green runs) and then Avi listening once.
6. **4: cutting Case Study.** Plus the résumé route handler (ADR 0003 behaviour, fallback PDF from git history) and the `/en`/`/he` 308 redirects.
7. **5: QA** pass over everything, plus a follow-up issue listing the undesigned pages.

Report to Avi after each phase: PR link, screenshots, and anything that needs his decision.

## Quality bar (every PR, before asking for review)

- WCAG 2.2 AA. Landmarks, one h1, no skipped levels. Visible `:focus-visible` everywhere, with hover mirrored on focus. Contrast measured by you, including focus rings and diagram lines. 44px touch targets (our own bar).
- Keyboard pass by hand in Chromium and Firefox. Check where focus lands after client navigation.
- Responsive: run the sweep (320–1920px, landscape ~320px tall, 200%/400% zoom, 12/16/20/32px browser text via Firefox prefs, 3 engines), then look at the screenshots yourself.
- axe per page × theme × open state, no new waivers without Avi.
- Lighthouse mobile + desktop ≥95 on `next build && next start`. On WSL, run it from a scratch dir.
- Pixel diff against the prototype served locally (same route, width, theme), explaining or fixing each difference.
- Commits: one concern per commit, Conventional scope, a 1–3 line "why" body. Prettier and Stylelint before each commit, never a format commit afterwards. commit-audit clean before the first push. Docs get their own commits.
- Every UI change is verified live in a browser (Playwright), not only by tests.

## Approvals

- **Approved:** the dependencies listed in #33; creating and pushing `rebuild` and phase branches; opening PRs into `rebuild`; closing your own superseded PRs.
- **Ask Avi first** (with a recommendation): any other dependency, any architecture or behaviour choice not in #33, any deviation from the prototype, `--no-verify`, anything touching `main` or Vercel settings.
- **Never:** merge, push to `main`, name the client company, share the Figma link, paste Figma MCP output as code, or send Avi's personal details to outside services.

## Gotchas from the first attempt

- upload-artifact skips dot folders: use `include-hidden-files: true` for `.shots/`.
- Cache Playwright browsers by version, and use current Node 24 action majors.
- Sweep: a per-page matrix. Screenshots taller than 32767px fail, so the sweep takes the first screen only for very tall pages.
- Preview-only CSP sources for the Vercel toolbar (#33 lists them). Previews are behind Vercel login, so test locally.
- `pkill -f <pattern>` can kill your own shell: stop servers by PID or port.
