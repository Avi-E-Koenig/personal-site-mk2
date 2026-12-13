import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { SiteShell } from '@/app/SiteShell'
import { routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'
import styles from './page.module.css'

// The 404 for every URL no route matches (enabled by experimental.globalNotFound in
// next.config.ts). It bypasses the [locale] layout, so it renders the same SiteShell itself.
// There's no locale in the URL here; English is the only (default) one.
const locale = routing.defaultLocale

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'notFound' })
  return {
    metadataBase: new URL(siteUrl),
    title: t('metaTitle'),
    robots: { index: false },
  }
}

export default async function GlobalNotFound() {
  const t = await getTranslations({ locale, namespace: 'notFound' })

  return (
    <SiteShell locale={locale}>
      <div className={styles.page}>
        <h1>{t('heading')}</h1>
        <p className={styles.lead}>{t('body')}</p>
      </div>
    </SiteShell>
  )
}
