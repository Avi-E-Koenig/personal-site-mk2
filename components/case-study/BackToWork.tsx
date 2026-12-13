import { getTranslations } from 'next-intl/server'
import { Button } from '@/components/Button/Button'
import styles from './sections.module.css'

/** The way back. The prototype's "Next: Supplier documents" link is left out until that
 *  case study exists (Avi's decision for the OCR/AI links, via the monitor). */
export async function BackToWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'cutting' })

  return (
    <div className={styles.back}>
      <Button href="/#work" variant="secondary">
        {t('back')}
      </Button>
    </div>
  )
}
