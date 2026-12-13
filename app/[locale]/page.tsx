import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { About } from '@/components/home/About'
import { Contact } from '@/components/home/Contact'
import { Experience } from '@/components/home/Experience'
import { Featured } from '@/components/home/Featured'
import { Hero } from '@/components/home/Hero'
import { HowIWork } from '@/components/home/HowIWork'
import { Impact } from '@/components/home/Impact'
import { MoreWork } from '@/components/home/MoreWork'
import { pageMetadata } from '@/lib/metadata'

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return pageMetadata({
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: '/',
  })
}

/** Home: the prototype's eight sheets in order, each its own section component. */
export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Hero locale={locale} />
      <Impact locale={locale} />
      <Featured locale={locale} />
      <MoreWork locale={locale} />
      <Experience locale={locale} />
      <HowIWork locale={locale} />
      <About locale={locale} />
      <Contact locale={locale} />
    </>
  )
}
