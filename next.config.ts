import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

// Vercel's preview toolbar (vercel.live) is injected on preview deployments only, so its
// sources are allowed only there (VERCEL_ENV=preview). Sources per directive from
// https://vercel.com/docs/vercel-toolbar/managing-toolbar. Production gets none of them.
const isPreview = process.env.VERCEL_ENV === 'preview'
const toolbar = (...sources: string[]) => (isPreview ? ` ${sources.join(' ')}` : '')
const vercelLive = toolbar('https://vercel.live')

// Same-origin only. 'unsafe-inline' for scripts and styles because pages are statically
// prerendered: there is no per-request nonce, and Next inlines its bootstrap scripts
// (as will the theme script that runs before first paint).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' data: blob:${toolbar('https://vercel.live', 'https://vercel.com')}`,
  `font-src 'self'${toolbar('https://vercel.live', 'https://assets.vercel.com')}`,
  `connect-src 'self'${toolbar('https://vercel.live', 'wss://ws-us3.pusher.com')}`,
  `frame-src 'self'${vercelLive}`,
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // proxy.ts strips trailing slashes itself, in the same single 308 as the legacy /en and /he
  // prefixes; Next's own redirect would run first and make /en/ two hops.
  skipTrailingSlashRedirect: true,
  experimental: {
    // app/global-not-found.tsx answers every unmatched URL. Next's documented fix when the
    // root layout sits under a dynamic segment (app/[locale]/layout.tsx): a not-found page
    // inside that layout is only rendered client-side. Avi approved the flag (PR #35).
    globalNotFound: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

// Points next-intl at the per-request config (locale + messages).
const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

export default withNextIntl(nextConfig)
