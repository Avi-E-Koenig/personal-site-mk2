import { describe, expect, it } from 'vitest'
import { baseUrl, pageAlternates } from './seo'

describe('pageAlternates', () => {
  it('points the canonical URL at the page', () => {
    expect(pageAlternates('/case-studies')).toEqual({ canonical: `${baseUrl}/case-studies` })
  })

  it('has no hreflang alternates (English only, ADR 0005)', () => {
    expect(pageAlternates('')).not.toHaveProperty('languages')
  })
})
