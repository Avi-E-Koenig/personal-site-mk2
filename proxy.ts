import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// Next 16 calls middleware "proxy". next-intl's middleware maps unprefixed URLs to the
// default locale ('/' → [locale]=en) and redirects '/en/...' to its unprefixed form.
export default createMiddleware(routing)

export const config = {
  // Skip API routes, Next internals, Vercel internals and files (anything with a dot).
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
