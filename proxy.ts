import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { resolveRedirect } from './lib/redirects'

// next-intl's middleware maps unprefixed URLs to the default locale ('/' → [locale]=en).
const intl = createMiddleware(routing)

/**
 * Next 16 calls middleware "proxy". Every redirect a visitor can meet is a single hop, decided
 * by resolveRedirect (lib/redirects.ts, ADR 0010): the legacy /en and /he prefixes, a trailing
 * slash, and the old site's routes. next.config.ts turns off Next's own trailing-slash redirect
 * (skipTrailingSlashRedirect), because it runs first and would chain with these: /en/ → /en → /.
 */
export default function proxy(request: NextRequest) {
  // Repeated slashes never get here: Next's server answers /en//x with its own 308 to /en/x
  // first (next/dist/server/base-server.js), so that rare form takes two hops.
  const redirect = resolveRedirect(request.nextUrl.pathname)

  if (redirect) {
    // a plain URL: NextURL (request.nextUrl) puts the request's trailing slash back on output
    const url = new URL(request.url)
    url.pathname = redirect.pathname
    url.hash = redirect.hash
    return NextResponse.redirect(url, redirect.status)
  }
  return intl(request)
}

export const config = {
  // Skip API routes, Next internals, Vercel internals and files (anything with a dot).
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
