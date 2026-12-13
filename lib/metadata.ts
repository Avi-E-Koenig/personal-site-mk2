import type { Metadata } from 'next'

/**
 * A page's title, description, canonical URL and Open Graph text (spec #33, story 20). Next
 * replaces a layout's openGraph object rather than merging into it, so each page gets the
 * whole set here. URLs are relative to metadataBase (lib/site.ts). No og:image yet: it needs
 * a design (phase 5 follow-up, Avi's decision).
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Avi Koenig',
      type: 'website',
      locale: 'en_US',
    },
  }
}
