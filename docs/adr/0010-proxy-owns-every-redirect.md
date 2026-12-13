# The proxy owns every redirect: legacy locale prefixes, trailing slashes and old routes, one hop each

**Status:** accepted

Old links to `/en`, `/en/*`, `/he` and `/he/*` must reach the English page at the same path in exactly one permanent redirect (spec #33, story 19). The site is English only and unprefixed (ADR 0007), and Hebrew is gone, so both prefixes are simply dropped.

Next's defaults can't do it in one hop:

- next-intl's middleware answers `/en` with a 307 (it treats the default locale's prefix as a soft redirect).
- Next's built-in trailing-slash redirect runs before `redirects()` and before the proxy, so `/en/` became 308 → `/en` → another redirect → `/`.

So `next.config.ts` sets `skipTrailingSlashRedirect: true`, and `proxy.ts` handles both cases before next-intl runs. It strips a leading `/en` or `/he` segment in any letter case (next-intl matches locales case-insensitively, so `/EN` would otherwise get its 307), and strips trailing slashes. When the path changed, it answers with a single 308 to the result, query string kept. Every other request goes on to next-intl unchanged.

Consequences:

- The proxy now owns trailing slashes for every page, not just legacy ones. `/case-studies/cutting-optimization/` is one 308 to the unslashed URL, as before.
- Paths the proxy's matcher skips (anything with a dot, and `/_next`, `/_vercel`, `/api`) get no trailing-slash redirect any more. `/resume.pdf/` serves the PDF (200), and `/_next/static/chunks/` is a 404. Nothing links to either.
- A URL with repeated slashes (`/en//x`) still takes two hops. Next's server answers any `//` with its own 308 before the proxy runs (`next/dist/server/base-server.js`, not configurable): `/en//x` → `/en/x` → `/x`. Old links don't have that form.
- The redirect is built from `new URL(request.url)`, not `request.nextUrl.clone()`. NextURL puts the request's trailing slash back when serialised, which made `/x/` redirect to itself.
- `e2e/redirects.spec.ts` pins each form with `maxRedirects: 0`, and checks that the target answers without a second redirect.

## Addendum (2026-12-13, #43): the old site's routes

The live site (`main`) serves five routes the rebuild doesn't have. So that old links and bookmarks don't 404 after the cutover, the proxy redirects them too (Avi decided each row):

| Old route       | Goes to       | Status | Why this status                                                  |
| --------------- | ------------- | ------ | ---------------------------------------------------------------- |
| `/resume`       | `/resume.pdf` | 308    | The PDF is the résumé now; the move is final                     |
| `/services`     | `/`           | 307    | A Services page is planned (#43); a 308 would be cached over it  |
| `/mindset`      | `/#how`       | 307    | The Home section stands in until a Mindset page exists           |
| `/contact`      | `/#contact`   | 307    | Same, for a Contact page                                         |
| `/case-studies` | `/#work`      | 308    | Home's Work list is the index; no separate index page is planned |

- The logic moved to `lib/redirects.ts` (`resolveRedirect`), a pure function with unit tests; `proxy.ts` only turns its answer into a response.
- The route map applies after the prefix and trailing-slash strips, in the same pass, so `/en/services/` is still one hop. When a route matches, its status wins over the strip's 308: the final answer must not be cached as permanent if the target is temporary.
- Old routes match as whole paths in any letter case, like the prefix. `/case-studies/cutting-optimization` is not `/case-studies`.
- A fragment in `Location` is standard (RFC 9110 §10.2.2). `e2e/redirects.spec.ts` checks that Chromium, Firefox and WebKit all land on the section.
