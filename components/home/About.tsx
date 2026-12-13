import { getTranslations } from 'next-intl/server'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import styles from './About.module.css'

/** Sheet 07: two paragraphs about Avi. */
export async function About({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.about' })

  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <SectionHeader id="about-title" sheet={t('sheet')} title={t('title')} />
      <div className={styles.text}>
        <p>{t('support')}</p>
        <p>{t('instructor')}</p>
      </div>
    </section>
  )
}
