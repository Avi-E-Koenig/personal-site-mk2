# Rebuild from scratch on a wiped branch

**Status:** accepted

The "H · Working Drawing" redesign was first done as a migration: the existing Next.js site was moved to the new design page by page on `experimental/redesign`. Every phase carried the old structure, the old styling (Tailwind 3 tokens, px breakpoints), the Hebrew locale and accumulated fixes along with it. Phases were slow to build and hard to review, and the result would still sit on code Avi can't explain line by line, which matters because he may be asked about it in interviews.

So we start again from an empty tree. A new integration branch, `rebuild`, is cut from `experimental/redesign`, and its first PR deletes every file. The site is then rebuilt in phases (tooling, foundations, Home, diagrams, Case Study, QA), each a PR into `rebuild` that Avi reviews and merges. Production `main` is not touched until a separate cutover decision. The full spec is issue #33.

**Kept:**

- ADRs 0001–0004, unchanged apart from the status lines below. The decision history stays readable in one place.
- The design reference in `design/`: the `direction-h-en` HTML prototype (visual, copy and tokens), design-review-v3-plan, design-review-v2, and the build brief. It is a reference only, excluded from the build and from every tool.
- The repository, the Vercel project and the domain (the domain-portability part of ADR 0001 still holds).
- The résumé behaviour of ADR 0003: a route handler proxying the Google Doc, with a bundled fallback PDF. It is rebuilt in phase 4.
- From 0002: next-intl, with English served without a URL prefix.
- From 0004: the kind of checks (pre-push gate, Playwright + axe in three engines, the responsive sweep, commit-audit, the pixel diff). The scripts verified in PR #31 are reused from git history and adapted to the new tree, recorded in the tooling ADR.
- Everything else stays readable in git history (`experimental/redesign`, `main`).

**Dropped:**

- All application code, styles, content files and config of the old site.
- Tailwind. Styling is a global token stylesheet plus CSS Modules, ported from the prototype's `style.css`.
- The Hebrew locale and its content. Only permanent redirects from `/he` and `/en` URLs to their English equivalents remain (phase 4).
- next-themes. A small inline script applies the stored or system theme before first paint.

**Superseded in part:**

- **0001**: it kept the mk2 codebase for its content, bilingual i18n, RTL and SEO, and rejected a rebuild from scratch because it would discard them. This rebuild does that, inside the same repository: the code, the Hebrew content and RTL go, and content facts come back from the prototype. The repository, the Vercel project and the portable domain still stand.
- **0002**: the site is English only. Hebrew `/he` routes, Hebrew SEO, hreflang for Hebrew and the language toggle are gone. The `[locale]` structure with an unprefixed default stays, so a Portuguese locale can be added later without changing English URLs.
- **0004**: the integration branch is `rebuild`, not `experimental/redesign`, and CI runs on PRs into it. Everything is blocking from the start (no report-only sweep), there is no Prettier baseline commit (the tree is formatted from its first line) and no Hebrew-switcher axe waiver. The test setup changes with the stack. The tooling phase records the new setup in its own ADR.

## Considered Options

- **Continue the page-by-page migration**: rejected, for the reasons above. Each phase spent its effort on removing old code rather than building the new design.
- **A new repository**: rejected. It would lose the issue and PR history, the Vercel project and the ADRs for no gain; a wiped branch gives the same empty start.
- **Wipe `main` directly**: rejected. Production must stay live and unchanged until Avi decides to cut over.
