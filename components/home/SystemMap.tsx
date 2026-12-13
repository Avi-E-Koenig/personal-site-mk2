import { getTranslations } from 'next-intl/server'
import { systemMap } from '@/content/system-map'
import { buildSystemMap, type FlowCard as FlowCardModel, type SystemMapText } from '@/lib/diagram'
import diagram from './diagram.module.css'
import styles from './SystemMap.module.css'

// Sheet 01. The drawing, the caption list and the small-screen flow cards all come
// from one model built from content/system-map.ts and the messages (lib/diagram.ts).

const kindClass = { hub: styles.hub, company: '', external: styles.ext }

function FlowCard({ card, as: Tag = 'div' }: { card: FlowCardModel; as?: 'div' | 'li' }) {
  return (
    <Tag className={`${styles.card} ${kindClass[card.kind]}`}>
      <p className={styles.cardName}>
        {card.name} {card.sub && <span>{card.sub}</span>}
      </p>
      {card.note && <p className={styles.io}>{card.note}</p>}
      {card.io.map((line) => (
        <p key={line.verb} className={`${styles.io} ${styles.verbed}`}>
          <span className={styles.verb}>{line.verb}</span> <span>{line.text}</span>
        </p>
      ))}
    </Tag>
  )
}

export async function SystemMap({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.map' })
  // raw: the model takes the plain messages object, the same one its unit tests use
  const home = await getTranslations({ locale, namespace: 'home' })
  const text = home.raw('map') as SystemMapText
  const { nodes, edges, captions, flow } = buildSystemMap(systemMap, text)

  return (
    // The figcaption names the figure natively; the SVG gets its own short name, and the
    // caption list below carries every connection as text.
    <figure className={styles.map}>
      <figcaption className={styles.title}>{t('title')}</figcaption>
      <div className={styles.drawing}>
        {/* A group, not an img: an img's children are hidden, and the nodes must be reachable.
            Each node is a graphics-symbol (an image to screen readers) named by its box and
            described by its caption items; the edges are drawing only, since the captions
            already say every connection in words. */}
        <svg className={styles.svg} viewBox="0 0 600 470" role="group" aria-label={t('svgLabel')}>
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
            <marker
              id="map-arrow-lit"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,1.5 L9,5 L0,8.5 z" className={styles.arrowLit} />
            </marker>
          </defs>
          {edges.map((e) => (
            <g key={e.node} className={styles.edge} data-e={e.ends} aria-hidden="true">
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
            <g
              key={n.id}
              className={`${styles.node} ${kindClass[n.kind]}`}
              data-n={n.id}
              tabIndex={0}
              role="graphics-symbol"
              aria-label={n.name}
              aria-describedby={n.describedBy.join(' ')}
            >
              {/* the focus ring: drawn 6 units outside the box, on the surface, so it keeps its
                contrast next to the hub's forest fill too */}
              <rect
                className={styles.ring}
                x={x - 6}
                y={y - 6}
                width={w + 12}
                height={h + 12}
                rx="5"
              />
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
            <li key={c.id} id={c.id} data-e={c.ends}>
              {/* the space leads the text node: Chromium's description drops a
                  whitespace-only node between <b> and the text ("floor.Operators") */}
              <b>{c.title}</b>
              {` ${c.text}`}
            </li>
          ))}
        </ul>
      </div>

      {/* Small screens: the same nodes as cards, each card's flows folded into it. Only one
          of drawing+captions or cards is displayed at a time, so a screen reader meets the
          facts once. */}
      <div className={styles.flow}>
        <FlowCard card={flow.lead} />
        <FlowCard card={flow.hub} />
        <ul className={styles.branches}>
          {flow.branches.map((card) => (
            <FlowCard key={card.id} card={card} as="li" />
          ))}
        </ul>
      </div>
    </figure>
  )
}
