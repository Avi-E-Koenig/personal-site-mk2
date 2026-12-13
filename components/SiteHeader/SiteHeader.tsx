import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle'
import { SiteNav } from './SiteNav'
import styles from './SiteHeader.module.css'

/** Site header: name (home link), main navigation, theme toggle. */
export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'shell' })

  return (
    <header className={styles.head}>
      <div className={styles.bar}>
        <Link className={styles.brand} href="/">
          {t('brand')}
        </Link>
        <SiteNav
          label={t('navLabel')}
          items={{
            work: t('work'),
            mindset: t('mindset'),
            resume: t('resume'),
            contact: t('contact'),
          }}
        />
        <div className={styles.tools}>
          <ThemeToggle toDark={t('toDark')} toLight={t('toLight')} />
        </div>
      </div>
    </header>
  )
}
