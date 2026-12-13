// Sheet 01, the hero's system map: its shape as data. Words live in messages/en.json
// (home.map), keyed by these ids; lib/diagram.ts joins the two into what the page renders.
// Geometry is the prototype's, in its 600 × 470 viewBox.

export type MapNodeKind = 'hub' | 'company' | 'external'

export type MapNodeData = {
  id: string
  kind: MapNodeKind
  /** the node's box in viewBox units */
  rect: { x: number; y: number; w: number; h: number }
  /** leave the subtitle off this node's flow card (the prototype's database card has none) */
  cardWithoutSub?: true
}

export type MapEdgeData = {
  /** the non-hub end; every edge runs to the hub */
  node: string
  /** the drawn path, hub end and node end both included */
  d: string
  /** data flows from the hub to the node only (one arrowhead) */
  oneWay?: boolean
  /** where the edge's two label lines start; `end` anchors them at their right end */
  label: { x: number; y: number; end?: boolean }
}

export type SystemMapData = {
  nodes: MapNodeData[]
  /** in caption order: the caption list, the keyboard order and the flow-card branches follow it */
  edges: MapEdgeData[]
  /** the node whose flow card sits above the hub card on small screens */
  flowLead: string
}

export const systemMap: SystemMapData = {
  nodes: [
    { id: 'erp', kind: 'company', rect: { x: 12, y: 34, w: 184, h: 60 } },
    { id: 'mgmt', kind: 'company', rect: { x: 404, y: 34, w: 184, h: 60 } },
    { id: 'hub', kind: 'hub', rect: { x: 200, y: 206, w: 200, h: 72 } },
    { id: 'db', kind: 'company', rect: { x: 12, y: 402, w: 184, h: 60 }, cardWithoutSub: true },
    { id: 'nest', kind: 'external', rect: { x: 208, y: 402, w: 184, h: 60 } },
    { id: 'floor', kind: 'company', rect: { x: 404, y: 402, w: 184, h: 60 } },
  ],
  edges: [
    { node: 'erp', d: 'M104 94 V150 H260 V206', label: { x: 116, y: 118 } },
    { node: 'db', d: 'M200 242 H104 V402', label: { x: 116, y: 310 } },
    { node: 'nest', d: 'M300 278 V402', label: { x: 310, y: 352 } },
    { node: 'floor', d: 'M400 242 H496 V402', label: { x: 484, y: 310, end: true } },
    {
      node: 'mgmt',
      d: 'M340 206 V150 H496 V94',
      oneWay: true,
      label: { x: 484, y: 118, end: true },
    },
  ],
  flowLead: 'erp',
}
