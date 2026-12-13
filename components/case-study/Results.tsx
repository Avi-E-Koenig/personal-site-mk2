import { getTranslations } from 'next-intl/server'
import { Metric } from '@/components/Metric/Metric'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { buildMetrics, type MetricText } from '@/lib/metrics'
import styles from './Results.module.css'

const keys = ['waste', 'savings'] as const

/** Results (the outcome): two numbers, each with its qualifier. */
export async function Results({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting.results' })
  const cutting = await getTranslations({ locale, namespace: 'cutting' })
  const metrics = buildMetrics(
    keys,
    cutting.raw('results') as Record<(typeof keys)[number], MetricText>,
  )

  return (
    <section className={styles.results} aria-labelledby="res-title">
      <div className={styles.wrap}>
        <SectionHeader id="res-title" sheet={t('sheet')} />
        <dl className={styles.metrics}>
          {metrics.map((m) => (
            <Metric key={m.label} {...m} long />
          ))}
        </dl>
      </div>
    </section>
  )
}
