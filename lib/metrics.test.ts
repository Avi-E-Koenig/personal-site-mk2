import { describe, expect, it } from 'vitest'
import en from '@/messages/en.json'
import { buildMetrics } from './metrics'

// Seam 2 (spec #33): every metric carries its qualifier ("measured", "approximate"…).

const keys = ['people', 'waste', 'documents'] as const

describe('metrics', () => {
  it('gives every Home metric its qualifier', () => {
    const metrics = buildMetrics(keys, en.home.impact)

    expect(metrics.map((m) => [m.value, m.qualifier])).toEqual([
      ['~50', 'approximate'],
      ['12–17%', 'measured'],
      ['Seconds', 'process time, before and after'],
    ])
  })

  it('gives every case study metric its qualifier', () => {
    const metrics = buildMetrics(['waste', 'savings'], en.cutting.results)

    expect(metrics.map((m) => [m.value, m.qualifier])).toEqual([
      ['12–17%', 'measured'],
      ['₪20,000–30,000', 'estimated by company management'],
    ])
  })

  it('rejects a metric whose qualifier is empty', () => {
    const text = { ...en.home.impact, waste: { ...en.home.impact.waste, qualifier: '  ' } }

    expect(() => buildMetrics(keys, text)).toThrow('metric "waste": missing qualifier')
  })

  it('rejects a metric that is not in the messages', () => {
    expect(() => buildMetrics(['people', 'savings'], en.home.impact)).toThrow(/"savings"/)
  })
})
