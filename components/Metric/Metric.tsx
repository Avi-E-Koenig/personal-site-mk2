import styles from './Metric.module.css'

type Props = {
  /** the number as shown, e.g. "12–17%" */
  value: string
  /** what the number counts, e.g. "less material waste from cutting optimization" */
  label: string
  /** one sentence of context */
  detail: string
  /** how the number is known ("measured", "approximate"…). Required: no bare numbers
   *  (spec #33, user story 8). */
  qualifier: string
  /** a long number ("₪20,000–30,000"): set smaller on small screens so it fits the line */
  long?: boolean
}

/**
 * One metric inside a <dl>: the label is the term, the number and its context are the
 * details. The number shows first (CSS order), but reads after its label, so a screen
 * reader hears "less material waste…, 12–17%, … measured".
 */
export function Metric({ value, label, detail, qualifier, long }: Props) {
  return (
    <div className={styles.metric}>
      <dt className={styles.label}>{label}</dt>
      <dd className={`${styles.value} ${long ? styles.long : ''}`}>{value}</dd>
      <dd className={styles.detail}>
        {detail}
        <span className={styles.qualifier}>{qualifier}</span>
      </dd>
    </div>
  )
}
