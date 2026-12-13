import { getTranslations } from 'next-intl/server'
import styles from './SiteFooter.module.css'

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'shell' })

  return (
    <footer className={styles.foot}>
      <div className={styles.bar}>
        <span>{t('footerName')}</span>
        <span className={styles.mono}>{t('footerDomain')}</span>
      </div>
    </footer>
  )
}
