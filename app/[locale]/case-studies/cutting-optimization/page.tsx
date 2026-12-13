import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { BackToWork } from '@/components/case-study/BackToWork'
import { CaseHero } from '@/components/case-study/CaseHero'
import { Figure } from '@/components/case-study/Figure'
import { Process } from '@/components/case-study/Process'
import { Results } from '@/components/case-study/Results'
import { Role } from '@/components/case-study/Role'
import { caseStudyPath } from '@/lib/site'
import { pageMetadata } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/case-studies/cutting-optimization'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'cutting' })
  return pageMetadata({
    title: t('metaTitle'),
    description: t('metaDescription'),
    path: caseStudyPath,
  })
}

/**
 * The cutting-optimization case study, in the prototype's order: the situation (title
 * sheet), the approach (process strip and the operator's view), my role, the outcome.
 */
export default async function CuttingCaseStudy({
  params,
}: PageProps<'/[locale]/case-studies/cutting-optimization'>) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <CaseHero locale={locale} />
      <Process locale={locale} />
      <Figure locale={locale} />
      <Role locale={locale} />
      <Results locale={locale} />
      <BackToWork locale={locale} />
    </>
  )
}
