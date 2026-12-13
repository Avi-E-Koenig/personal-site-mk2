import { describe, expect, it } from 'vitest'
import {
  caseStudies,
  partsWithPage,
  findCaseStudy,
  flagship,
  selectedImpact,
  parts,
} from './case-studies'

const metrics = [...selectedImpact, ...parts.flatMap((part) => part.page?.results ?? [])]

describe('case study content', () => {
  it('gives every case study a unique slug', () => {
    const slugs = caseStudies.map((cs) => cs.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('makes every part belong to an existing case study', () => {
    for (const part of parts) expect(findCaseStudy(part.partOf)).toBeDefined()
  })

  it('says how every number is known', () => {
    for (const metric of metrics) expect(metric.qualifier.trim()).not.toBe('')
  })

  it('never names the client', () => {
    expect(JSON.stringify(caseStudies)).not.toMatch(/anak/i)
  })

  it('no longer claims the work was done alone', () => {
    expect(JSON.stringify(caseStudies)).not.toMatch(
      /single-handed|sole (developer|engineer)|only developer/i,
    )
  })
})

describe('findCaseStudy', () => {
  it('finds the flagship by slug', () => {
    expect(findCaseStudy('manufacturing-systems')).toBe(flagship)
  })

  it('returns undefined for an unknown slug', () => {
    expect(findCaseStudy('factory-mes')).toBeUndefined()
  })
})

describe('partsWithPage', () => {
  it('lists only parts with their own page', () => {
    expect(partsWithPage().map((part) => part.slug)).toEqual(['cutting-optimization'])
  })
})
