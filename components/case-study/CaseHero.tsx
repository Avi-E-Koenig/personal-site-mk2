import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import styles from './CaseHero.module.css'

const facts = ['client', 'partOf', 'role', 'team', 'users'] as const

/**
 * The case study's title sheet: breadcrumb, h1, the problem and my scope, and the facts
 * table. The breadcrumb is a nav with a list (the prototype's is a <p>), so a screen reader
 * hears it as "Breadcrumb navigation, list, 3 items", with the last marked as this page.
 */
export async function CaseHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting' })

  return (
    <section className={styles.hero} aria-labelledby="cs-title">
      <nav aria-label={t('crumb.label')}>
        <ol className={styles.crumb}>
          <li>
            <Link href="/">{t('crumb.home')}</Link>
          </li>
          <li>
            <Link href="/#work">{t('crumb.work')}</Link>
          </li>
          <li>
            <span aria-current="page">{t('crumb.current')}</span>
          </li>
        </ol>
      </nav>
      <div className={styles.grid}>
        <div className={styles.title}>
          <p className={styles.sheet}>{t('sheet')}</p>
          <h1 id="cs-title">{t('title')}</h1>
          <p className={styles.lead}>{t('problem')}</p>
          <p className={styles.scope}>{t('scope')}</p>
        </div>
        <dl className={styles.facts}>
          {facts.map((key) => (
            <div key={key}>
              <dt>{t(`facts.${key}.term`)}</dt>
              <dd>{t(`facts.${key}.value`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
