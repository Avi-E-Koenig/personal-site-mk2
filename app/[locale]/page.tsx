import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return { title: t('metaTitle') }
}

// Empty page for the tooling phase: one landmark and one h1, so the e2e and axe suites
// have something real to check. Phase 2 builds the Home page here.
export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'home' })

  return (
    <main>
      <h1>{t('heading')}</h1>
    </main>
  )
}
