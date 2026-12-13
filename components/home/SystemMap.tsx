import { getTranslations } from 'next-intl/server'
import { systemMap } from '@/content/system-map'
import { buildSystemMap, type SystemMapText } from '@/lib/diagram'
import diagram from './diagram.module.css'
import styles from './SystemMap.module.css'

// Sheet 01. The drawing, the caption list and (phase 3) the small-screen flow cards all come
// from one model built from content/system-map.ts and the messages (lib/diagram.ts).

const kindClass = { hub: styles.hub, company: '', external: styles.ext }

export async function SystemMap({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.map' })
  // raw: the model takes the plain messages object, the same one its unit tests use
  const home = await getTranslations({ locale, namespace: 'home' })
  const text = home.raw('map') as SystemMapText
  const { nodes, edges, captions } = buildSystemMap(systemMap, text)

  return (
    // The figcaption names the figure natively; the SVG gets its own short name, and the
    // caption list below carries every connection as text.
    <figure className={styles.map}>
      <figcaption className={styles.title}>{t('title')}</figcaption>
      <svg className={styles.svg} viewBox="0 0 600 470" role="img" aria-label={t('svgLabel')}>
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
          <g key={e.node} className={styles.edge}>
            <path d={e.d} className={e.oneWay ? styles.oneWay : undefined} />
            {e.label.lines.map((line, i) => (
              <text
                key={line}
                className={styles.edgeLabel}
                x={e.label.x}
                y={e.label.y + i * 16}
                textAnchor={e.label.end ? 'end' : undefined}
              >
                {line}
              </text>
            ))}
          </g>
        ))}
        {nodes.map(({ rect: { x, y, w, h }, ...n }) => (
          <g key={n.id} className={`${styles.node} ${kindClass[n.kind]}`}>
            <rect x={x} y={y} width={w} height={h} rx="2" />
            <text className={styles.nodeName} x={x + 14} y={y + (n.kind === 'hub' ? 30 : 26)}>
              {n.name}
            </text>
            <text className={styles.nodeSub} x={x + 14} y={y + (n.kind === 'hub' ? 50 : 44)}>
              {n.sub}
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
        {captions.map((c) => (
          <li key={c.id} id={c.id}>
            <b>{c.title}</b> {c.text}
          </li>
        ))}
      </ul>
    </figure>
  )
}
