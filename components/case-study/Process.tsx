import { getTranslations } from 'next-intl/server'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { cuttingProcess } from '@/content/visuals'
import { buildFlow } from '@/lib/visuals'
import { ProcessStrip } from './ProcessStrip'
import styles from './sections.module.css'

/** Detail A: how a cutting layout gets from the order to the operator (the approach). */
export async function Process({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting.process' })
  // raw: the plain messages block, the same one the strip's unit test resolves
  const cutting = await getTranslations({ locale, namespace: 'cutting' })
  const steps = buildFlow(cuttingProcess, cutting.raw('process').steps as Record<string, string>)

  return (
    <section className={styles.section} aria-labelledby="proc-title">
      <SectionHeader id="proc-title" sheet={t('sheet')} title={t('title')} />
      <ProcessStrip steps={steps} built={t('built')} external={t('external')} />
    </section>
  )
}
