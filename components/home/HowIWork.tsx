import { getTranslations } from 'next-intl/server'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import styles from './HowIWork.module.css'

const principles = ['operation', 'people', 'outcome'] as const

/** Sheet 06: three working principles (target of the Mindset link). */
export async function HowIWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.how' })

  return (
    <section className={styles.section} id="how" aria-labelledby="how-title">
      <SectionHeader id="how-title" sheet={t('sheet')} title={t('title')} />
      <div className={styles.grid}>
        <ul className={styles.principles}>
          {principles.map((key) => (
            <li key={key}>
              <h3>{t(`${key}.title`)}</h3>
              <p>{t(`${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
