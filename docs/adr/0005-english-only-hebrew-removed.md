# English only for now: the Hebrew locale is removed and /he redirects

**Status:** accepted. Supersedes [ADR 0002](0002-i18n-locale-routing-full-seo.md).

The redesign ships in English only (owner decision, 2026-12-13). The `he` locale, `messages/he.json`, the Hebrew case-study and services content, the EN/HE switcher, and the Hebrew `hreflang` and sitemap alternates are removed. `/he` and `/he/*` answer **308** to the English URL (`next.config.ts` redirects), so existing links and indexed pages land on the right page instead of a 404, and crawlers treat the move as permanent.

next-intl stays wired with a single `en` locale (unprefixed URLs, `[locale]` segment, messages in `messages/en.json`), and the CSS keeps using logical properties, so Hebrew can come back later as a new locale rather than a rewrite.

## Considered Options

- **Keep Hebrew alongside the redesign**: rejected for now, the redesign's copy and diagrams were designed in English and a Hebrew pass would need its own design work (re-laid-out diagrams, typography).
- **Let `/he` 404**: rejected, it breaks every shared and indexed Hebrew link.
- **Remove next-intl entirely**: rejected, it would make bringing Hebrew back a rewrite.
