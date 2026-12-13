import { getTranslations } from 'next-intl/server'
import { Metric } from '@/components/Metric/Metric'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import styles from './Impact.module.css'

const metrics = ['people', 'waste', 'documents'] as const

/** Sheet 02: three numbers, each with its qualifier. */
export async function Impact({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.impact' })

  return (
    <section className={styles.impact} aria-labelledby="impact-title">
      <div className={styles.wrap}>
        <SectionHeader id="impact-title" sheet={t('sheet')} />
        <dl className={styles.metrics}>
          {metrics.map((key) => (
            <Metric
              key={key}
              value={t(`${key}.value`)}
              label={t(`${key}.label`)}
              detail={t(`${key}.detail`)}
              qualifier={t(`${key}.qualifier`)}
            />
          ))}
        </dl>
      </div>
    </section>
  )
}
