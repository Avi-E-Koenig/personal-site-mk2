import { getTranslations } from 'next-intl/server'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import styles from './Experience.module.css'

const roles = ['manufacturer', 'flare', 'tictuk', 'partner', 'eden'] as const
const fits = ['integration', 'backend', 'delivery'] as const

/** Sheet 05: five roles, newest first, then where Avi fits on a team and the stack. */
export async function Experience({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.experience' })

  return (
    <section className={styles.section} id="experience" aria-labelledby="exp-title">
      <SectionHeader id="exp-title" sheet={t('sheet')} title={t('title')} />
      <ol className={styles.roles}>
        {roles.map((key) => (
          <li key={key}>
            <p className={styles.date}>{t(`roles.${key}.dates`)}</p>
            <p className={styles.role}>{t(`roles.${key}.role`)}</p>
            <p className={styles.org}>{t(`roles.${key}.org`)}</p>
            <p className={styles.line}>{t(`roles.${key}.line`)}</p>
          </li>
        ))}
      </ol>

      <div className={styles.caps}>
        <h3 className={styles.capsTitle}>{t('fit.title')}</h3>
        <ul className={styles.fits}>
          {fits.map((key) => (
            <li key={key}>
              <h4>{t(`fit.${key}.title`)}</h4>
              <p>{t(`fit.${key}.text`)}</p>
            </li>
          ))}
        </ul>
        <p className={styles.stack}>
          <b>{t('stack.label')}</b> {t('stack.text')}
        </p>
      </div>
    </section>
  )
}
