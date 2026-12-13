import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import styles from '../page.module.css'

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: { canonical: '/' },
  }
}

// Placeholder until phase 2 builds the Home sections here: one h1 inside the shell.
export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'home' })

  return (
    <div className={styles.page}>
      <h1>{t('heading')}</h1>
    </div>
  )
}
