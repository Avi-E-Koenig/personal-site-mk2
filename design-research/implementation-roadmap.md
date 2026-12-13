# Implementation roadmap

Nothing here starts until a direction is chosen. Estimates are for C and one developer; B's phase 2 is about half as long, and A's shorter still.

## Phase 0: fix today's bugs (half a day, any direction)

These are live problems, independent of the redesign, and worth shipping now in one small PR.

| Fix | Where |
|---|---|
| Hebrew never uses Heebo, so it falls back to a system font | `app/[locale]/layout.tsx:48`, `tailwind.config.ts:50` |
| Hebrew phone number displays in the wrong order | `components/ContactLinks.tsx:36` |
| Marker gap is on the wrong side in Hebrew (`mr-2`) | `components/ContactLinks.tsx:50` |
| Footer links are grey in light mode but blue in dark | `.link` in `app/globals.css:52` |

Decide separately: whether a first visit should follow the OS dark setting (`app/providers.tsx`), and which facts are right where the resume PDF and the site disagree (40 or 50 years; two email addresses).

## Phase 1: foundation (1-2 days)

Themeable accent and new tokens, fonts chosen by language, global focus style, `TextLink`, shared page grid. **Done when** every current page renders in the new tokens in both languages and themes.

## Phase 2: Home (3-4 days)

`CutSheet` with its fallback list, introduction, process strip, factory sentence, looking-for, contact label. **Done when** it works without JavaScript, with a keyboard, at 320-1920px, in both languages.

## Phase 3: Case Studies (2 days)

`CaseStudyLayout` for all three. The other two have no figures in the copy, so the layout must look right without them. Separate URLs per study would help sharing and search; that is a routing decision to make first.

## Phase 4: Services, Mindset, Resume, Contact (2-3 days)

Shorten Services and add an early call to action. Cut Mindset's overlap with Case Studies. Consider an HTML resume with the PDF as a download; check it against ADR 0003 first.

## Phase 5: check and ship (1 day)

Real iPhone and Android, Safari, Firefox, a screen reader in both languages, contrast, Lighthouse before and after, social preview images.

## Risks

| Risk | Response |
|---|---|
| The sheet breaks when copy changes | Outlines as data, automated screenshots at key widths, plain list as fallback |
| `light-dark()` and container units need 2024 or newer browsers | Use the site's existing `.dark` class instead |
| Hebrew copy sounds translated | Native review before merge |
| Scope creep | Ship phase by phase; every phase leaves the site releasable |
