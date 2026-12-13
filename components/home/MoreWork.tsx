import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { caseStudyPath } from '@/lib/site'
import { CutSheet } from './CutSheet'
import { ProcessFlow } from './ProcessFlow'
import styles from './MoreWork.module.css'

/**
 * Sheet 04: three cards with one anatomy (tag, title, outcome, visual, link), aligned
 * across cards with CSS subgrid. Only the cutting card links anywhere yet: the OCR and AI
 * pages aren't designed, so their "How it works" links wait for them (phase 5 follow-up).
 */
export async function MoreWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.more' })

  return (
    <section className={styles.section} aria-labelledby="more-title">
      <SectionHeader id="more-title" sheet={t('sheet')} title={t('title')} />
      <div className={styles.cards}>
        <article className={`${styles.card} ${styles.cut}`}>
          <p className={styles.top}>
            <span>{t('cut.number')}</span>
            <span>{t('cut.tag')}</span>
          </p>
          <div className={styles.body}>
            <h3>{t('cut.title')}</h3>
            <p className={styles.outcome}>
              <b>{t('cut.outcome')}</b>
              {t('cut.rest')}
            </p>
          </div>
          <div className={styles.visual}>
            <CutSheet
              caption={t('cut.visual.caption')}
              stamp={t('cut.visual.stamp')}
              label={t('cut.visual.label')}
              part={t('cut.visual.part')}
              offcut={t('cut.visual.offcut')}
            />
          </div>
          <Link className={styles.link} href={caseStudyPath}>
            {t('cut.link')}
          </Link>
        </article>

        <article className={styles.card}>
          <p className={styles.top}>
            <span>{t('ocr.number')}</span>
            <span>{t('ocr.tag')}</span>
          </p>
          <div className={styles.body}>
            <h3>{t('ocr.title')}</h3>
            <p className={styles.outcome}>
              <b>{t('ocr.outcome')}</b>
              {t('ocr.rest')}
            </p>
          </div>
          <div className={styles.visual}>
            <p className={styles.visualHead}>{t('ocr.visual.caption')}</p>
            <ProcessFlow
              label={t('ocr.visual.label')}
              steps={[
                { label: t('ocr.visual.document') },
                { label: t('ocr.visual.ocr') },
                { label: t('ocr.visual.validation'), note: t('ocr.visual.validationNote') },
                {
                  label: t('ocr.visual.record'),
                  note: t('ocr.visual.recordNote'),
                  kind: 'strong',
                },
                {
                  label: t('ocr.visual.review'),
                  note: t('ocr.visual.reviewNote'),
                  kind: 'dashed',
                  rail: { kind: 'dashed' },
                },
              ]}
            />
          </div>
        </article>

        <article className={styles.card}>
          <p className={styles.top}>
            <span>{t('ai.number')}</span>
            <span>{t('ai.tag')}</span>
          </p>
          <div className={styles.body}>
            <h3>{t('ai.title')}</h3>
            <p className={styles.outcome}>{t('ai.rest')}</p>
          </div>
          <div className={styles.visual}>
            <p className={styles.visualHead}>{t('ai.visual.caption')}</p>
            <ProcessFlow
              label={t('ai.visual.label')}
              steps={[
                { label: t('ai.visual.question') },
                { label: t('ai.visual.assistant') },
                { label: t('ai.visual.mcp'), note: t('ai.visual.mcpNote') },
                {
                  label: t('ai.visual.database'),
                  rail: { kind: 'gate', label: t('ai.visual.gate') },
                },
                { label: t('ai.visual.report'), note: t('ai.visual.reportNote'), kind: 'strong' },
              ]}
            />
          </div>
        </article>
      </div>
    </section>
  )
}
