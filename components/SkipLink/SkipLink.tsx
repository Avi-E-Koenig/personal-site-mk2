import styles from './SkipLink.module.css'

/** First focusable element: jumps past the header to <main id="main">. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a className={styles.skip} href="#main">
      {label}
    </a>
  )
}
