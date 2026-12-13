// The small visuals on the Sheet 04 cards, as data. Words live in messages/en.json under
// home.more.<card>.visual, keyed by the names here; lib/visuals.ts checks and resolves them.

/** [x, y, width, height] in the sheet's viewBox units */
export type Box = readonly [number, number, number, number]

export type CutSheetData = {
  /** the stock sheet, drawn inset by 1 unit so its stroke stays inside the viewBox */
  stock: { w: number; h: number }
  /** the parts nested on it: illustrative, not a real cutting plan */
  parts: Box[]
  /** the offcut left over */
  offcut: Box
}

export const cutSheet: CutSheetData = {
  stock: { w: 320, h: 172 },
  parts: [
    [6, 6, 104, 78],
    [114, 6, 70, 78],
    [188, 6, 88, 48],
    [188, 58, 88, 26],
    [280, 6, 34, 110],
    [6, 88, 58, 78],
    [68, 88, 116, 37],
    [68, 129, 116, 37],
    [188, 88, 88, 78],
  ],
  offcut: [280, 120, 34, 46],
}

/** One step of a process flow; `label` and `note` are message keys under the card's visual. */
export type FlowStepData = {
  label: string
  note?: string
  /** strong: the result (forest border); dashed: a step outside the automated flow */
  kind?: 'strong' | 'dashed'
  /** the rail leading into this step: dashed (happens later), or a gate with its label key */
  rail?: { kind: 'dashed' } | { kind: 'gate'; label: string }
}

export const ocrFlow: FlowStepData[] = [
  { label: 'document' },
  { label: 'ocr' },
  { label: 'validation', note: 'validationNote' },
  { label: 'record', note: 'recordNote', kind: 'strong' },
  { label: 'review', note: 'reviewNote', kind: 'dashed', rail: { kind: 'dashed' } },
]

export const aiFlow: FlowStepData[] = [
  { label: 'question' },
  { label: 'assistant' },
  { label: 'mcp', note: 'mcpNote' },
  { label: 'database', rail: { kind: 'gate', label: 'gate' } },
  { label: 'report', note: 'reportNote', kind: 'strong' },
]

/** The case study's process strip (Detail A); words in messages/en.json under
 *  cutting.process.steps. The nesting engine is third-party, so its step is dashed. */
export const cuttingProcess: FlowStepData[] = [
  { label: 'order', note: 'orderNote' },
  { label: 'engine', note: 'engineNote', kind: 'dashed' },
  { label: 'layout', note: 'layoutNote' },
  { label: 'tablet', note: 'tabletNote' },
  { label: 'sync', note: 'syncNote' },
]
