import { describe, expect, it } from 'vitest'
import { experience } from './experience'

const startYear = (period: string) => Number(period.slice(0, 4))

describe('experience', () => {
  it('lists five roles since 2017, newest first', () => {
    const years = experience.map((role) => startYear(role.period))
    expect(years).toHaveLength(5)
    expect(years.at(-1)).toBe(2017)
    expect([...years].sort((a, b) => b - a)).toEqual(years)
  })

  it('keeps the manufacturer anonymous', () => {
    expect(JSON.stringify(experience)).not.toMatch(/anak/i)
  })
})
