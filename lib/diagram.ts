import type { MapNodeKind, SystemMapData } from '@/content/system-map'
import type en from '@/messages/en.json'

/** The words for Sheet 01, as messages/en.json holds them under home.map. */
export type SystemMapText = (typeof en)['home']['map']

export type MapNode = {
  id: string
  kind: MapNodeKind
  name: string
  sub: string
  rect: { x: number; y: number; w: number; h: number }
  /** ids of the caption items that describe this node (aria-describedby) */
  describedBy: string[]
}

export type MapEdge = {
  /** the non-hub end */
  node: string
  /** both ends, space-separated, for CSS `[data-e~=…]` matching */
  ends: string
  d: string
  oneWay: boolean
  label: { x: number; y: number; end: boolean; lines: string[] }
}

export type MapCaption = { id: string; ends: string; title: string; text: string }

export type FlowCard = {
  id: string
  kind: MapNodeKind
  name: string
  sub?: string
  /** "sends orders, stock"…; the hub card has a single note instead */
  io: { verb: string; text: string }[]
  note?: string
}

export type SystemMapModel = {
  /** in keyboard order: caption order, then the hub, which every caption describes */
  nodes: MapNode[]
  edges: MapEdge[]
  captions: MapCaption[]
  /** small screens: the lead card, the hub card, then one branch card per other node */
  flow: { lead: FlowCard; hub: FlowCard; branches: FlowCard[] }
}

export const captionId = (node: string) => `map-c-${node}`

/** A message that must be there and say something: an empty string fails the build. */
function required<T extends string>(value: T | undefined, what: string): T {
  if (!value?.trim()) throw new Error(`system map: missing ${what}`)
  return value
}

/**
 * Joins the map's shape (content/system-map.ts) with its words (messages) into everything
 * the page renders: SVG nodes and edges, the caption list, and the small-screen flow cards.
 * Pure, so the rules below are unit-tested (spec #33 seam 2) rather than eyeballed:
 * exactly one hub; every other node has exactly one edge to it, one caption and one card;
 * each node is described by its own caption, the hub by all of them.
 */
export function buildSystemMap(data: SystemMapData, text: SystemMapText): SystemMapModel {
  const hubs = data.nodes.filter((n) => n.kind === 'hub')
  if (hubs.length !== 1) throw new Error(`system map: needs exactly one hub, found ${hubs.length}`)
  const hub = hubs[0]!

  const byId = new Map(data.nodes.map((n) => [n.id, n]))
  if (byId.size !== data.nodes.length) throw new Error('system map: duplicate node id')

  const edgeNodes = data.edges.map((e) => e.node)
  for (const id of edgeNodes) {
    if (!byId.has(id) || id === hub.id) throw new Error(`system map: edge to unknown node "${id}"`)
  }
  const others = data.nodes.filter((n) => n !== hub).map((n) => n.id)
  if (new Set(edgeNodes).size !== edgeNodes.length || edgeNodes.length !== others.length) {
    throw new Error('system map: every node needs exactly one edge to the hub')
  }

  const nodeText = text.nodes as Record<string, { name: string; sub: string } | undefined>
  const edgeText = text.edges as Record<string, string[] | undefined>
  const captionText = text.captions as Record<string, { title: string; text: string } | undefined>
  const ioText = text.flow.io as Record<string, { verb: string; text: string }[] | undefined>

  const ends = (node: string) => `${node} ${hub.id}`

  const captions: MapCaption[] = edgeNodes.map((id) => ({
    id: captionId(id),
    ends: ends(id),
    title: required(captionText[id]?.title, `caption title for "${id}"`),
    text: required(captionText[id]?.text, `caption text for "${id}"`),
  }))

  const node = (id: string, describedBy: string[]): MapNode => {
    const n = byId.get(id)!
    return {
      id,
      kind: n.kind,
      name: required(nodeText[id]?.name, `name for node "${id}"`),
      sub: required(nodeText[id]?.sub, `subtitle for node "${id}"`),
      rect: n.rect,
      describedBy,
    }
  }

  const nodes = [
    ...edgeNodes.map((id) => node(id, [captionId(id)])),
    node(
      hub.id,
      captions.map((c) => c.id),
    ),
  ]

  const edges: MapEdge[] = data.edges.map((e) => {
    const lines = edgeText[e.node] ?? []
    if (lines.length !== 2 || lines.some((l) => !l.trim())) {
      throw new Error(`system map: edge "${e.node}" needs two label lines`)
    }
    return {
      node: e.node,
      ends: ends(e.node),
      d: e.d,
      oneWay: e.oneWay ?? false,
      label: { x: e.label.x, y: e.label.y, end: e.label.end ?? false, lines },
    }
  })

  const card = (id: string): FlowCard => {
    const n = nodes.find((m) => m.id === id)!
    const io = ioText[id] ?? []
    if (!io.length || io.some((r) => !r.verb.trim() || !r.text.trim())) {
      throw new Error(`system map: flow card "${id}" needs its sends/gets lines`)
    }
    const sub = byId.get(id)!.cardWithoutSub ? undefined : n.sub
    return { id, kind: n.kind, name: n.name, sub, io }
  }

  if (!edgeNodes.includes(data.flowLead)) {
    throw new Error(`system map: flow lead "${data.flowLead}" is not a node with an edge`)
  }

  return {
    nodes,
    edges,
    captions,
    flow: {
      lead: card(data.flowLead),
      hub: {
        id: hub.id,
        kind: hub.kind,
        name: nodes.at(-1)!.name,
        sub: nodes.at(-1)!.sub,
        io: [],
        note: required(text.flow.hubNote, 'hub card note'),
      },
      branches: edgeNodes.filter((id) => id !== data.flowLead).map(card),
    },
  }
}
