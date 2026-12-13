import styles from './ProcessFlow.module.css'

export type Step = {
  label: string
  note?: string
  /** strong: the result (forest border); dashed: a step outside the automated flow */
  kind?: 'strong' | 'dashed'
  /** the rail leading into this step: dashed (happens later), or a gate with its label */
  rail?: { kind: 'dashed' } | { kind: 'gate'; label: string }
}

const railClass = { dashed: styles.railDashed, gate: styles.gate }

/**
 * A vertical process flow: boxes joined by rails, the same line language as the system map.
 * The rails are drawing only (aria-hidden), so the list reads as its steps in order; the
 * list's name says what connects them.
 */
export function ProcessFlow({ label, steps }: { label: string; steps: Step[] }) {
  return (
    <ol className={styles.flow} aria-label={label}>
      {steps.flatMap((step, i) => [
        i > 0 && (
          <li
            key={`rail-${i}`}
            className={`${styles.rail} ${step.rail ? railClass[step.rail.kind] : ''}`}
            aria-hidden="true"
          >
            {step.rail?.kind === 'gate' && <span>{step.rail.label}</span>}
          </li>
        ),
        <li key={step.label} className={`${styles.step} ${step.kind ? styles[step.kind] : ''}`}>
          {step.label}
          {step.note && (
            <>
              {' '}
              <span>{step.note}</span>
            </>
          )}
        </li>,
      ])}
    </ol>
  )
}
