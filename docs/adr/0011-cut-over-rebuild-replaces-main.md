# Cut over: rebuild replaces main

**Status:** accepted

The rebuild (ADR 0005, spec #33) is finished: phases T–5 and the #43 follow-ups that could be built are merged into `rebuild`. Production still serves the old site from `main`. Avi decided (2026-12-13) to replace it with one PR, `rebuild` → `main`.

- **A merge commit, not a squash.** `main` keeps every rebuild commit and its PR history. `main` has no commits that `rebuild` lacks (its tip 289c789 is an ancestor of `rebuild`), so the merge has no conflicts and changes `main`'s tree to exactly `rebuild`'s.
- **PRs go into `main` from now on.** `rebuild` is retired: no more PRs into it. The remote branch is kept as a record.
- **Rollback: Vercel's instant rollback** to the previous production deployment (the old site). It changes what the domain serves without a new build, and is undone the same way. A `git revert -m 1` of the merge commit would follow it to bring `main` back in line.

What visitors see change: the redesigned Home and the cutting case study, English only. The old routes redirect (ADR 0010's addendum, #44): `/resume`, `/services`, `/mindset`, `/contact` and `/case-studies`, plus every `/en` and `/he` form.

## The tooling follows the branch

- `pr-checks.yml` runs on PRs into `main`. It also keeps `rebuild` until the cutover PR is merged, so CI runs on that PR and on anything still open into `rebuild`.
- `commit-audit.mjs` and the pre-push hook default to `origin/main`. Until the cutover, they use `origin/rebuild` instead when the pushed tip is fewer commits ahead of it, so a branch cut from `rebuild` isn't audited against all 160 of its commits. After the cutover `main` is always the nearer one.

### No commit audit on the cutover PR

The cutover PR's range (`origin/main..rebuild`) is every rebuild commit at once. The audit flags 37 of them, almost all SPLIT: a scope like `docs(adr)` or `chore(contrast)` recurs across separate PRs, which is fine per PR but not consecutive over the whole range. Two early commits from `experimental/redesign` (f68ebe8, 05c35fe) predate the audit and have no body. Every rebuild commit passed the audit in its own PR into `rebuild`. So the audit step is skipped on exactly that PR (`head_ref == 'rebuild' && base_ref == 'main'`). The rest of the `static` job and every other job still run on it.

Rejected:

- **Audit only first-parent commits.** It changes the tool for every PR to suit one.
- **Merge with a red check.** It leaves red CI as the record of the cutover.

## Follow-up: the rebuild cleanup

Done after the cutover (#47, merge commit 4ab5b15, 2026-12-13):

- drop `rebuild` from `pr-checks.yml`'s branches
- remove the commit-audit skip
- remove `origin/rebuild` from the audit's and the hook's default base

ADR 0006 is superseded in part: its integration branch, `rebuild`, is now `main`.
