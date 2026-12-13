import type { FlowStep } from '@/lib/visuals'
import diagram from '@/components/home/diagram.module.css'
import styles from './ProcessStrip.module.css'

type Props = { steps: FlowStep[]; built: string; external: string }

/**
 * Detail A: the steps from order to floor, left to right from 900px, top to bottom below.
 * Each step is a list item with its own h3, so the headings list shows the five steps. The
 * arrows between boxes are CSS drawing; the order of the list says the same.
 */
export function ProcessStrip({ steps, built, external }: Props) {
  return (
    <>
      <ol className={styles.strip}>
        {steps.map((step) => (
          <li key={step.label} className={step.kind === 'dashed' ? styles.ext : undefined}>
            <h3>{step.label}</h3>
            <p>{step.note}</p>
          </li>
        ))}
      </ol>
      <p className={`${diagram.legend} ${styles.legend}`}>
        <span>
          <i aria-hidden="true" />
          {built}
        </span>
        <span>
          <i className={diagram.dash} aria-hidden="true" />
          {external}
        </span>
      </p>
    </>
  )
}
