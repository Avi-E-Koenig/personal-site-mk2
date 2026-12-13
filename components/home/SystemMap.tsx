import { getTranslations } from 'next-intl/server'
import diagram from './diagram.module.css'
import styles from './SystemMap.module.css'

// Static port of the prototype's Sheet 01 drawing (phase 2). Phase 3 renders it from
// diagram data, adds the hover/focus highlighting and the small-screen flow cards.
// Geometry is the prototype's, in its 600 × 470 viewBox.

type NodeId = 'erp' | 'mgmt' | 'hub' | 'db' | 'nest' | 'floor'

const nodes: { id: NodeId; x: number; y: number; w: number; h: number; kind?: 'hub' | 'ext' }[] = [
  { id: 'erp', x: 12, y: 34, w: 184, h: 60 },
  { id: 'mgmt', x: 404, y: 34, w: 184, h: 60 },
  { id: 'hub', x: 200, y: 206, w: 200, h: 72, kind: 'hub' },
  { id: 'db', x: 12, y: 402, w: 184, h: 60 },
  { id: 'nest', x: 208, y: 402, w: 184, h: 60, kind: 'ext' },
  { id: 'floor', x: 404, y: 402, w: 184, h: 60 },
]

// Each edge: its path, whether data flows one way only (no start arrow), and where its two
// label lines sit. Labels are real data flows.
const edges: {
  id: Exclude<NodeId, 'hub'>
  d: string
  oneWay?: boolean
  label: { x: number; y: number; end?: boolean }
}[] = [
  { id: 'erp', d: 'M104 94 V150 H260 V206', label: { x: 116, y: 118 } },
  { id: 'mgmt', d: 'M340 206 V150 H496 V94', oneWay: true, label: { x: 484, y: 118, end: true } },
  { id: 'db', d: 'M200 242 H104 V402', label: { x: 116, y: 310 } },
  { id: 'nest', d: 'M300 278 V402', label: { x: 310, y: 352 } },
  { id: 'floor', d: 'M400 242 H496 V402', label: { x: 484, y: 310, end: true } },
]

const captionOrder = ['erp', 'db', 'nest', 'floor', 'mgmt'] as const

export async function SystemMap({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.map' })

  return (
    <figure className={styles.map} aria-labelledby="map-title">
      <div className={styles.frame}>
        <p className={styles.title} id="map-title">
          {t('title')}
        </p>
        {/* One image with a name; the captions below carry the same facts as text. */}
        <svg className={styles.svg} viewBox="0 0 600 470" role="img" aria-labelledby="map-title">
          <defs>
            <marker
              id="map-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,1.5 L9,5 L0,8.5 z" className={styles.arrow} />
            </marker>
          </defs>
          {edges.map((e) => (
            <g key={e.id} className={styles.edge}>
              <path d={e.d} className={e.oneWay ? styles.oneWay : undefined} />
              {[0, 1].map((line) => (
                <text
                  key={line}
                  className={styles.edgeLabel}
                  x={e.label.x}
                  y={e.label.y + line * 16}
                  textAnchor={e.label.end ? 'end' : undefined}
                >
                  {t(`edges.${e.id}.${line}`)}
                </text>
              ))}
            </g>
          ))}
          {nodes.map((n) => (
            <g key={n.id} className={`${styles.node} ${n.kind ? styles[n.kind] : ''}`}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="2" />
              <text className={styles.nodeName} x={n.x + 14} y={n.y + (n.kind === 'hub' ? 30 : 26)}>
                {t(`nodes.${n.id}.name`)}
              </text>
              <text className={styles.nodeSub} x={n.x + 14} y={n.y + (n.kind === 'hub' ? 50 : 44)}>
                {t(`nodes.${n.id}.sub`)}
              </text>
            </g>
          ))}
        </svg>

        <p className={`${diagram.legend} ${styles.legend}`}>
          <span>
            <i className={diagram.fill} aria-hidden="true" />
            {t('legend.hub')}
          </span>
          <span>
            <i aria-hidden="true" />
            {t('legend.company')}
          </span>
          <span>
            <i className={diagram.dash} aria-hidden="true" />
            {t('legend.external')}
          </span>
        </p>

        <ul className={styles.captions}>
          {captionOrder.map((id) => (
            <li key={id}>
              <b>{t(`captions.${id}.title`)}</b> {t(`captions.${id}.text`)}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
