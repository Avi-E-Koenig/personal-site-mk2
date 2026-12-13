import { getTranslations } from 'next-intl/server'
import { CutSheet } from '@/components/home/CutSheet'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import styles from './sections.module.css'

/** Detail B: the cut-sheet drawing at full width, with a caption saying it is invented. */
export async function Figure({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting.figure' })

  return (
    <section className={styles.section} aria-labelledby="fig-title">
      <SectionHeader id="fig-title" sheet={t('sheet')} title={t('title')} />
      <figure className={styles.figure}>
        <CutSheet
          caption={t('caption')}
          stamp={t('stamp')}
          label={t('label')}
          stock={t('stock')}
          part={t('part')}
          offcut={t('offcut')}
        />
        <figcaption>{t('note')}</figcaption>
      </figure>
    </section>
  )
}
