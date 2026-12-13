import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { SiteShell } from '@/app/SiteShell'
import { routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
}

// One static page per locale at build time (only 'en' today).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  // Lets next-intl's server APIs read the locale without request headers, which keeps
  // the page statically prerendered.
  setRequestLocale(locale)

  return <SiteShell locale={locale}>{children}</SiteShell>
}
