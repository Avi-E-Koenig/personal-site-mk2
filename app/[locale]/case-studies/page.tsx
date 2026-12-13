import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { caseStudies, type CaseStudy } from '@/content/case-studies'
import { pageAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'caseStudiesPage' })
  const title = `${t('title')} — Avi Koenig`
  const description = t('metaDescription')
  return {
    title,
    description,
    alternates: pageAlternates('/case-studies'),
    openGraph: { title, description, type: 'website', siteName: 'Avi Koenig' },
    twitter: { card: 'summary', title, description },
  }
}

// Interim list until phase 4 builds the case-study pages from the design.
function Summary({ cs }: { cs: CaseStudy }) {
  if (cs.kind === 'flagship') return <>{cs.summary}</>
  return (
    <>
      {cs.outcome.emphasis && <strong>{cs.outcome.emphasis}, </strong>}
      {cs.outcome.text}
    </>
  )
}

export default async function CaseStudiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'caseStudiesPage' })

  return (
    <div className="section">
      <div className="container-content">
        <header className="mb-10">
          <p className="eyebrow mb-2">{t('eyebrow')}</p>
          <h1 className="text-h1 md:text-h1-md text-text-primary mb-3">{t('title')}</h1>
          <p className="text-text-secondary max-w-2xl">{t('intro')}</p>
        </header>

        <div className="space-y-6">
          {caseStudies.map((cs) => (
            <article key={cs.slug} id={cs.slug} className="card p-6 sm:p-8 scroll-mt-24">
              <p className="eyebrow mb-3">{cs.sector}</p>
              <h2 className="text-h2 md:text-h2-md text-text-primary mb-4">{cs.title}</h2>
              <p className="text-text-secondary leading-relaxed">
                <Summary cs={cs} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
