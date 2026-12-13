import diagram from './diagram.module.css'
import styles from './CutSheet.module.css'

// Parts nested on one stock sheet, the prototype's illustration (static; phase 3 renders the
// visuals from content data). No text inside the SVG, so it reads at any width: labels are
// HTML (design-review-v3 P2).
const parts = [
  [6, 6, 104, 78],
  [114, 6, 70, 78],
  [188, 6, 88, 48],
  [188, 58, 88, 26],
  [280, 6, 34, 110],
  [6, 88, 58, 78],
  [68, 88, 116, 37],
  [68, 129, 116, 37],
  [188, 88, 88, 78],
] as const

type Props = { caption: string; stamp: string; label: string; part: string; offcut: string }

export function CutSheet({ caption, stamp, label, part, offcut }: Props) {
  return (
    <>
      <p className={styles.head}>
        <span>{caption}</span>
        <span className={styles.stamp}>{stamp}</span>
      </p>
      <svg className={styles.sheet} viewBox="0 0 320 172" role="img" aria-label={label}>
        <rect className={styles.stock} x="1" y="1" width="318" height="170" />
        {parts.map(([x, y, width, height]) => (
          <rect
            key={`${x},${y}`}
            className={styles.part}
            x={x}
            y={y}
            width={width}
            height={height}
          />
        ))}
        <rect className={styles.waste} x="280" y="120" width="34" height="46" />
      </svg>
      <p className={diagram.legend}>
        <span>
          <i className={diagram.part} aria-hidden="true" />
          {part}
        </span>
        <span>
          <i className={diagram.waste} aria-hidden="true" />
          {offcut}
        </span>
      </p>
    </>
  )
}
