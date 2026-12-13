# avi-koenig.dev

Avi Koenig's portfolio, rebuilt from scratch in the "H · Working Drawing" design.

This branch (`rebuild`) starts from an empty tree. The site is built phase by phase, each a PR into `rebuild`; production stays on `main` until a separate cutover. Why: [ADR 0005](docs/adr/0005-rebuild-from-scratch-on-a-wiped-branch.md). What: [issue #33](https://github.com/Avi-E-Koenig/personal-site-mk2/issues/33).

- `design/`: the design reference (the `direction-h-en` prototype, design reviews, build brief). Reference only, never built or linted.
- `docs/adr/`: architecture decisions.
