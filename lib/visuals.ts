import type { Box, CutSheetData, FlowStepData } from '@/content/visuals'

/** A process-flow step with its words resolved: what ProcessFlow renders. */
export type FlowStep = {
  label: string
  note?: string
  kind?: 'strong' | 'dashed'
  rail?: { kind: 'dashed' } | { kind: 'gate'; label: string }
}

const overlap = ([ax, ay, aw, ah]: Box, [bx, by, bw, bh]: Box) =>
  ax < bx + bw && bx < ax + aw && ay < by + bh && by < ay + ah

/**
 * Checks the cut-sheet illustration: every part and the offcut lie inside the stock sheet
 * and none overlap, so an edit to the numbers can't draw parts on top of each other.
 */
export function checkCutSheet(data: CutSheetData): CutSheetData {
  const { w, h } = data.stock
  const boxes = [...data.parts, data.offcut]
  boxes.forEach(([x, y, bw, bh], i) => {
    // the stock is drawn inset by 1 unit; boxes must sit inside its outline
    if (bw <= 0 || bh <= 0 || x < 1 || y < 1 || x + bw > w - 1 || y + bh > h - 1) {
      throw new Error(`cut sheet: box ${i} is outside the stock sheet`)
    }
    boxes.slice(i + 1).forEach((other, j) => {
      if (overlap(boxes[i]!, other))
        throw new Error(`cut sheet: boxes ${i} and ${i + 1 + j} overlap`)
    })
  })
  return data
}

/** Resolves a process flow's message keys into its words; a missing or empty one throws. */
export function buildFlow(steps: FlowStepData[], text: Record<string, string>): FlowStep[] {
  const word = (key: string) => {
    const value = text[key]
    if (!value?.trim()) throw new Error(`process flow: missing text "${key}"`)
    return value
  }
  if (steps[0]?.rail) throw new Error('process flow: the first step has no rail into it')

  return steps.map((s) => ({
    label: word(s.label),
    ...(s.note && { note: word(s.note) }),
    ...(s.kind && { kind: s.kind }),
    ...(s.rail && {
      rail: s.rail.kind === 'gate' ? { kind: 'gate', label: word(s.rail.label) } : s.rail,
    }),
  }))
}
