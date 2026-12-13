import { getTranslations } from 'next-intl/server'
import styles from './Role.module.css'

const items = ['architecture', 'integrations', 'erp', 'ui', 'delivery', 'support'] as const

/** My role: what I owned, in a ruled box, and the team beside it. */
export async function Role({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting.role' })

  return (
    <section className={styles.section} aria-labelledby="role-title">
      <div className={styles.grid}>
        <div className={styles.box}>
          <h2 id="role-title">{t('title')}</h2>
          <ul>
            {items.map((key) => (
              <li key={key}>{t(`items.${key}`)}</li>
            ))}
          </ul>
        </div>
        <div className={styles.text}>
          <h3>{t('teamTitle')}</h3>
          <p>{t('team')}</p>
        </div>
      </div>
    </section>
  )
}
