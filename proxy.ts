import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'

// next-intl's middleware maps unprefixed URLs to the default locale ('/' → [locale]=en).
const intl = createMiddleware(routing)

// The old site's locale prefixes, in any case (next-intl would otherwise answer /EN with a
// 307 of its own). Hebrew is gone and English is unprefixed, so both lead to the English page
// at the same path (spec #33, story 19).
const legacyPrefix = /^\/(?:en|he)(?=\/|$)/i

/**
 * Next 16 calls middleware "proxy". Every redirect a visitor can meet is a single 308 here:
 * the legacy /en and /he prefixes, and a trailing slash. next.config.ts turns off Next's own
 * trailing-slash redirect (skipTrailingSlashRedirect), because it runs first and would chain
 * with these: /en/ → /en → /.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  // Repeated slashes never get here: Next's server answers /en//x with its own 308 to /en/x
  // first (next/dist/server/base-server.js), so that rare form takes two hops.
  const target = pathname.replace(legacyPrefix, '').replace(/\/+$/, '') || '/'

  if (target !== pathname) {
    // a plain URL: NextURL (request.nextUrl) puts the request's trailing slash back on output
    const url = new URL(request.url)
    url.pathname = target
    return NextResponse.redirect(url, 308)
  }
  return intl(request)
}

export const config = {
  // Skip API routes, Next internals, Vercel internals and files (anything with a dot).
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
