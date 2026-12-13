import styles from './SectionHeader.module.css'

type Props = {
  /** id of the h2, for the section's aria-labelledby */
  id: string
  /** the drawing-sheet label, e.g. "Sheet 03   Featured case study" */
  sheet: string
  /** the section heading; without one, the sheet label itself is the h2 */
  title?: string
}

/**
 * A section's sheet label and heading, as on a drawing set: the sheet number in mono on the
 * left, the heading across the remaining columns. The label is a <p>, so the headings list
 * of a screen reader shows the real headings, not sheet numbers.
 */
export function SectionHeader({ id, sheet, title }: Props) {
  if (!title) {
    return (
      <h2 id={id} className={styles.label}>
        {sheet}
      </h2>
    )
  }

  return (
    <div className={styles.head}>
      <p className={styles.sheet}>{sheet}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </div>
  )
}
