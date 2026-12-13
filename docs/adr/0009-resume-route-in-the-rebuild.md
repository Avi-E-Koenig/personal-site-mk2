# The résumé route in the rebuild: same behaviour, at its own URL

**Status:** accepted

ADR 0003's decision still holds: `/resume.pdf` proxies Avi's Google Doc as a PDF export, so an edit in Docs reaches the site within the hour without a redeploy, and a bundled last-known-good copy answers when Drive fails or sends something implausibly small. The rebuild (ADR 0005) keeps that behaviour and changes where it lives and how it caches. This ADR supersedes 0003 in those details.

- **The route is the URL.** The handler is `app/resume.pdf/route.ts`. The old site used `app/api/resume` plus a `beforeFiles` rewrite. The folder name carries the dot, so no rewrite is needed. The proxy's matcher already skips paths with a dot, so next-intl never sees it.
- **The fallback is not public.** It is `assets/resume-fallback.pdf`, restored from commit `1b14a1d`; it was `public/resume-fallback.pdf`. Under `public/` it would be a second URL with an old résumé on it. The handler reads it through `path.join(process.cwd(), …)`, which Next's output tracing follows, so `.next/server/app/resume.pdf/route.js.nft.json` lists the file and Vercel ships it with the function.
- **Caching.** The handler is dynamic (Next's default for GET handlers since 15). Two caches sit in front of Drive:
  - Next's data cache holds a 200 from Drive for an hour (`fetch(…, { next: { revalidate: 3600 } })`). Next caches only 200 responses, so a Drive error is retried on the next request. A 200 that is too small stays cached for up to that hour and the fallback is served meanwhile.
  - The CDN follows the response's own `Cache-Control`. Drive's PDF gets `s-maxage=3600, stale-while-revalidate=86400`. The fallback gets `s-maxage=300`, so Drive is tried again within five minutes, as ADR 0003 intended.
  - Not a route-level `revalidate = 3600`. That would prerender the PDF at build time and keep whatever a failed revalidation returned, the fallback included, for a full hour.
- **"Implausibly small"** means under 1,000 bytes. A one-page export is tens of kilobytes, and an error page or empty body is far smaller.
- **The Doc id is a code constant**, not an env var. It is fixed infrastructure, the same on every deployment.
- **Tests.** Vitest seam 3 (`app/resume.pdf/route.test.ts`) mocks only the outbound fetch and covers: Drive OK (PDF and headers), Drive non-OK, too small, and Drive unreachable, each against the real fallback file. An e2e test checks the live endpoint returns an inline PDF.

Refresh the fallback now and then by saving the live export over `assets/resume-fallback.pdf`.
