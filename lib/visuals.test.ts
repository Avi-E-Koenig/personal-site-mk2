import { describe, expect, it } from 'vitest'
import { aiFlow, cutSheet, cuttingProcess, ocrFlow, type CutSheetData } from '@/content/visuals'
import en from '@/messages/en.json'
import { buildFlow, checkCutSheet } from './visuals'

// Seam 2 (spec #33), the card visuals: run against the real data and English messages.

const copy = <T>(value: T): T => structuredClone(value)

describe('cut sheet', () => {
  it('accepts the real sheet: parts and offcut inside the stock, none overlapping', () => {
    expect(checkCutSheet(cutSheet).parts).toHaveLength(9)
  })

  it('rejects a part that overlaps another', () => {
    const data: CutSheetData = copy(cutSheet)
    data.parts = [...data.parts, [100, 50, 30, 30]]

    expect(() => checkCutSheet(data)).toThrow(/overlap/)
  })

  it('rejects a part that runs off the sheet', () => {
    const data: CutSheetData = copy(cutSheet)
    data.offcut = [280, 120, 34, 60]

    expect(() => checkCutSheet(data)).toThrow(/outside the stock/)
  })
})

describe('process flows', () => {
  it('resolves the OCR flow, ending in the manager review that comes afterwards', () => {
    const steps = buildFlow(ocrFlow, en.home.more.ocr.visual)

    expect(steps.map((s) => s.label)).toEqual([
      'Supplier document',
      'OCR extraction',
      'Validation',
      'Priority ERP record',
      'Manager review',
    ])
    expect(steps.at(-1)).toMatchObject({ kind: 'dashed', rail: { kind: 'dashed' } })
    expect(steps.find((s) => s.kind === 'strong')?.note).toBe('submitted automatically')
  })

  it('resolves the AI flow with its read-only gate before the database', () => {
    const steps = buildFlow(aiFlow, en.home.more.ai.visual)

    expect(steps.find((s) => s.rail)).toEqual({
      label: 'SQL database',
      rail: { kind: 'gate', label: 'read-only, queries only' },
    })
  })

  it('resolves the case study strip, with the third-party nesting engine dashed', () => {
    const steps = buildFlow(cuttingProcess, en.cutting.process.steps)

    expect(steps.map((s) => s.label)).toEqual([
      'Order data',
      'Third-party optimization',
      'Cutting layout',
      'Operator tablet',
      'ERP sync',
    ])
    expect(steps.filter((s) => s.kind === 'dashed').map((s) => s.label)).toEqual([
      'Third-party optimization',
    ])
    expect(steps.every((s) => s.note)).toBe(true)
  })

  it('rejects a step whose words are missing', () => {
    expect(() => buildFlow(aiFlow, { ...en.home.more.ai.visual, gate: '' })).toThrow(/"gate"/)
  })

  it('rejects a rail into the first step', () => {
    const steps = copy(ocrFlow)
    steps[0]!.rail = { kind: 'dashed' }

    expect(() => buildFlow(steps, en.home.more.ocr.visual)).toThrow(/first step/)
  })
})
