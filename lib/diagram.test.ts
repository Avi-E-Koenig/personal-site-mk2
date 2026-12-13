import { describe, expect, it } from 'vitest'
import { systemMap, type SystemMapData } from '@/content/system-map'
import en from '@/messages/en.json'
import { buildSystemMap, type SystemMapText } from './diagram'

// Seam 2 (spec #33): the content → diagram model. Runs against the real map data and the
// real English messages, so a content edit that breaks a rule fails here, not on the page.

const text = en.home.map
const build = (data: SystemMapData = systemMap, t: SystemMapText = text) => buildSystemMap(data, t)
const copy = <T>(value: T): T => structuredClone(value)

describe('system map model', () => {
  it('orders the nodes like the captions, with the hub last', () => {
    const model = build()

    expect(model.captions.map((c) => c.title)).toEqual([
      'Priority ERP ⇄ backend.',
      'Manufacturing database.',
      'Third-party nesting engine.',
      'Factory floor.',
      'Management app.',
    ])
    expect(model.nodes.map((n) => n.name)).toEqual([
      'Priority ERP',
      'Manufacturing database',
      'Nesting engine',
      'Factory-floor UI',
      'Management app',
      'Backend / API services',
    ])
  })

  it('describes each node by its own caption, and the hub by every caption', () => {
    const { nodes, captions } = build()
    const ids = captions.map((c) => c.id)

    for (const node of nodes.slice(0, -1)) {
      const own = captions.filter((c) => c.ends.split(' ').includes(node.id))
      expect(node.describedBy).toEqual(own.map((c) => c.id))
      expect(node.describedBy).toHaveLength(1)
    }
    expect(nodes.at(-1)).toMatchObject({ kind: 'hub', describedBy: ids })
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives every edge both of its ends, for highlighting, and two label lines', () => {
    const { edges } = build()

    expect(edges.map((e) => e.ends)).toEqual([
      'erp hub',
      'db hub',
      'nest hub',
      'floor hub',
      'mgmt hub',
    ])
    expect(edges.find((e) => e.node === 'erp')?.label.lines).toEqual([
      'orders, stock',
      'write-back to ERP',
    ])
    expect(edges.filter((e) => e.oneWay).map((e) => e.node)).toEqual(['mgmt'])
  })

  it('folds the map into flow cards: the lead, the hub, then one card per other node', () => {
    const { flow } = build()

    expect(flow.lead).toMatchObject({
      name: 'Priority ERP',
      io: [
        { verb: 'sends', text: 'orders, stock' },
        { verb: 'gets', text: 'production results' },
      ],
    })
    expect(flow.hub).toMatchObject({ kind: 'hub', note: text.flow.hubNote })
    expect(flow.branches.map((c) => c.id)).toEqual(['db', 'nest', 'floor', 'mgmt'])
    expect(flow.branches.find((c) => c.id === 'nest')?.kind).toBe('external')
    expect(flow.branches.find((c) => c.id === 'db')?.sub).toBeUndefined()
  })

  it('rejects a map without exactly one hub', () => {
    const data = copy(systemMap)
    data.nodes.find((n) => n.id === 'erp')!.kind = 'hub'

    expect(() => build(data)).toThrow(/exactly one hub/)
  })

  it('rejects an edge to a node that does not exist', () => {
    const data = copy(systemMap)
    data.edges[0]!.node = 'crm'

    expect(() => build(data)).toThrow(/unknown node "crm"/)
  })

  it('rejects a node left without an edge', () => {
    const data = copy(systemMap)
    data.edges.pop()

    expect(() => build(data)).toThrow(/exactly one edge/)
  })

  it('rejects a caption with no text, so no connection goes undescribed', () => {
    const t = copy(text)
    t.captions.nest.text = ' '

    expect(() => build(systemMap, t)).toThrow(/caption text for "nest"/)
  })

  it('rejects a flow card with no sends/gets line', () => {
    const t = copy(text)
    t.flow.io.floor = []

    expect(() => build(systemMap, t)).toThrow(/flow card "floor"/)
  })
})
