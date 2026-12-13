import { getTranslations } from 'next-intl/server'
import { Button } from '@/components/Button/Button'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { caseStudyPath } from '@/lib/site'
import styles from './Featured.module.css'

const facts = ['client', 'dates', 'role', 'users', 'team'] as const
const parts = ['erp', 'floor', 'cutting', 'documents'] as const

/** Sheet 03, the dark band: the featured case study in brief (target of the Work link). */
export async function Featured({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.featured' })

  return (
    <section className={styles.band} id="work" aria-labelledby="feat-title">
      <div className={styles.inner}>
        <SectionHeader id="feat-title" sheet={t('sheet')} title={t('title')} />
        <div className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.lead}>{t('lead')}</p>
            <p>{t('body')}</p>
          </div>
          <dl className={styles.facts}>
            {facts.map((key) => (
              <div key={key}>
                <dt>{t(`facts.${key}.term`)}</dt>
                <dd>{t(`facts.${key}.value`)}</dd>
              </div>
            ))}
          </dl>
          <ul className={styles.parts}>
            {parts.map((key) => (
              <li key={key}>
                <b>{t(`parts.${key}.title`)}</b>
                {t(`parts.${key}.text`)}
              </li>
            ))}
          </ul>
          <p className={styles.link}>
            <Button href={caseStudyPath} variant="secondary">
              {t('cta')}
            </Button>
          </p>
        </div>
      </div>
    </section>
  )
}
