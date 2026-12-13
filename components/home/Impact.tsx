import { getTranslations } from 'next-intl/server'
import { Metric } from '@/components/Metric/Metric'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { buildMetrics, type MetricText } from '@/lib/metrics'
import styles from './Impact.module.css'

const keys = ['people', 'waste', 'documents'] as const

/** Sheet 02: three numbers, each with its qualifier. */
export async function Impact({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.impact' })
  // raw: the plain messages block, the same one the metrics unit test checks
  const home = await getTranslations({ locale, namespace: 'home' })
  const metrics = buildMetrics(
    keys,
    home.raw('impact') as Record<(typeof keys)[number], MetricText>,
  )

  return (
    <section className={styles.impact} aria-labelledby="impact-title">
      <div className={styles.wrap}>
        <SectionHeader id="impact-title" sheet={t('sheet')} />
        <dl className={styles.metrics}>
          {metrics.map((m) => (
            <Metric key={m.label} {...m} />
          ))}
        </dl>
      </div>
    </section>
  )
}
