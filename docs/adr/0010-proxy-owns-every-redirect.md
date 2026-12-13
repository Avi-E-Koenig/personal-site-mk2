# The proxy owns every redirect: legacy locale prefixes and trailing slashes, one 308 each

**Status:** accepted

Old links to `/en`, `/en/*`, `/he` and `/he/*` must reach the English page at the same path in exactly one permanent redirect (spec #33, story 19). The site is English only and unprefixed (ADR 0007), and Hebrew is gone, so both prefixes are simply dropped.

Next's defaults can't do it in one hop:

- next-intl's middleware answers `/en` with a 307 (it treats the default locale's prefix as a soft redirect).
- Next's built-in trailing-slash redirect runs before `redirects()` and before the proxy, so `/en/` became 308 → `/en` → another redirect → `/`.

So `next.config.ts` sets `skipTrailingSlashRedirect: true`, and `proxy.ts` handles both cases before next-intl runs. It strips a leading `/en` or `/he` segment and any trailing slashes, and when the path changed it answers with a single 308 to the result, query string kept. Every other request goes on to next-intl unchanged.

Consequences:

- The proxy now owns trailing slashes for every page, not just legacy ones. `/case-studies/cutting-optimization/` is one 308 to the unslashed URL, as before.
- Paths the proxy's matcher skips (anything with a dot, and `/_next`, `/_vercel`, `/api`) get no trailing-slash redirect any more. `/resume.pdf/` serves the PDF (200), and `/_next/static/chunks/` is a 404. Nothing links to either.
- The redirect is built from `new URL(request.url)`, not `request.nextUrl.clone()`. NextURL puts the request's trailing slash back when serialised, which made `/x/` redirect to itself.
- `e2e/redirects.spec.ts` pins each form with `maxRedirects: 0`, and checks that the target answers without a second redirect.
