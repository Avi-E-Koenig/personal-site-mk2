/**
 * Where a request goes before it reaches a page, if anywhere (ADR 0010). proxy.ts calls this
 * for every request it sees and answers with at most one redirect.
 *
 * Three rewrites, applied in order to the path:
 * 1. drop a legacy /en or /he prefix (spec #33, story 19)
 * 2. drop trailing slashes
 * 3. map a route the old site had and the rebuild doesn't (#43, decided by Avi 2026-12-13)
 *
 * Steps 1–2 are permanent (308). Step 3 has its own status per route: a 307 where the real
 * page may come back (a permanent redirect is cached by browsers and would hide it).
 */

type Legacy = { path: string; hash?: string; status: 307 | 308 }

// Matched as whole paths in any letter case, like the legacy prefix: /Services is the same
// old link. Keys are lower case.
const legacyRoutes: Record<string, Legacy> = {
  '/resume': { path: '/resume.pdf', status: 308 },
  '/services': { path: '/', status: 307 },
  '/mindset': { path: '/', hash: 'how', status: 307 },
  '/contact': { path: '/', hash: 'contact', status: 307 },
  '/case-studies': { path: '/', hash: 'work', status: 308 },
}

const legacyPrefix = /^\/(?:en|he)(?=\/|$)/i

export type Redirect = { pathname: string; hash: string; status: 307 | 308 }

export function resolveRedirect(pathname: string): Redirect | null {
  const stripped = pathname.replace(legacyPrefix, '').replace(/\/+$/, '') || '/'
  const legacy = legacyRoutes[stripped.toLowerCase()]

  // a 307 wins over the strip's 308: the final hop must not be cached as permanent
  if (legacy) return { pathname: legacy.path, hash: legacy.hash ?? '', status: legacy.status }
  if (stripped !== pathname) return { pathname: stripped, hash: '', status: 308 }
  return null
}
