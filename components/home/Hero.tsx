import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { Button } from '@/components/Button/Button'
import { SystemMap } from './SystemMap'
import portrait from './avi-koenig.jpg'
import styles from './Hero.module.css'

/** Sheet 01: headline, lead, the title block (who, what, actions) and the system map. */
export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.hero' })

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.text}>
          <h1 id="hero-title" className={styles.title}>
            {t('title')}
          </h1>
          <p className={styles.lead}>{t('lead')}</p>

          <div className={styles.titleBlock}>
            <div className={styles.portrait}>
              {/* alt="": the name is the very next text, so a name here would be read twice
                  (WAI images tutorial, redundant images). Above the fold: load it now. */}
              <Image src={portrait} alt="" sizes="(width > 56.25em) 112px, 88px" loading="eager" />
            </div>
            <div className={styles.id}>
              <p className={styles.name}>{t('name')}</p>
              <p className={styles.role}>{t('role')}</p>
              <p className={styles.tagline}>{t('tagline')}</p>
              <p className={styles.years}>{t('years')}</p>
            </div>
            <div className={styles.actions}>
              <div className={styles.buttons}>
                <Button href="#work" variant="primary">
                  {t('viewWork')}
                </Button>
                <Button href="#contact" variant="secondary">
                  {t('contact')}
                </Button>
              </div>
              {/* a file, not a page: a plain link, so Next doesn't try to prefetch it */}
              <a className={styles.cv} href="/resume.pdf">
                {t('resume')}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.map}>
          <SystemMap locale={locale} />
        </div>
      </div>
    </section>
  )
}
