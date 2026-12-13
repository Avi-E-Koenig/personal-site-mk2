export const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://avi-koenig.dev'

/**
 * Canonical URL for a route. `path` is the pathname ('' for home, '/case-studies', …).
 * English only (ADR 0005), so there are no hreflang alternates.
 */
export function pageAlternates(path: string) {
  return { canonical: `${baseUrl}${path}` }
}
