import { cutSheet } from '@/content/visuals'
import { checkCutSheet } from '@/lib/visuals'
import diagram from './diagram.module.css'
import styles from './CutSheet.module.css'

// Parts nested on one stock sheet, the prototype's illustration, drawn from content data
// (checked: inside the sheet, no overlaps). No text inside the SVG, so it reads at any
// width: labels are HTML (design-review-v3 P2).
const { stock, parts, offcut: waste } = checkCutSheet(cutSheet)

type Props = { caption: string; stamp: string; label: string; part: string; offcut: string }

export function CutSheet({ caption, stamp, label, part, offcut }: Props) {
  return (
    <>
      <p className={styles.head}>
        <span>{caption}</span>
        <span className={styles.stamp}>{stamp}</span>
      </p>
      <svg
        className={styles.sheet}
        viewBox={`0 0 ${stock.w} ${stock.h}`}
        role="img"
        aria-label={label}
      >
        <rect className={styles.stock} x="1" y="1" width={stock.w - 2} height={stock.h - 2} />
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
        <rect
          className={styles.waste}
          x={waste[0]}
          y={waste[1]}
          width={waste[2]}
          height={waste[3]}
        />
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
