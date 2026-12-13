# English only, structured so a Portuguese locale can be added later

**Status:** accepted

The rebuilt site ships in English only. It still keeps next-intl and the `app/[locale]/` route structure, with one locale (`en`) and `localePrefix: 'as-needed'`. English URLs carry no prefix (`/`, `/case-studies/...`). UI strings live in `messages/en.json`, not in components.

The reason is a possible Portuguese version later (out of scope now). Adding it then means adding `'pt'` to `i18n/routing.ts` and a `messages/pt.json`. Portuguese pages appear under `/pt/...` and no English URL changes, so links, bookmarks and search results stay valid. A comment in `i18n/routing.ts` points here.

Details:

- `<html lang="en">` comes from the locale segment.
- Pages are prerendered per locale (`generateStaticParams` + `setRequestLocale`), so the i18n layer costs no per-request rendering.
- `localeCookie: false`: with a single locale there is no choice to remember, so responses don't set a `NEXT_LOCALE` cookie. Turn it back on together with a language switcher.
- next-intl's proxy redirects `/en/...` to the unprefixed URL with a 307. The legacy `/en` and `/he` URLs get explicit 308 redirects in phase 4 (spec #33).

## Considered Options

- **Drop next-intl and hard-code English**: rejected. Adding a locale later would mean moving every string and every route, and English URLs might change.
- **Prefix every locale (`/en/...`)**: rejected. The live site's English URLs are unprefixed, and a prefix would change all of them.
