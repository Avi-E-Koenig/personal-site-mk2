import { describe, expect, it } from 'vitest'
import { baseUrl, localeAlternates } from './seo'

describe('localeAlternates', () => {
  it('points the canonical URL at the English page by default', () => {
    expect(localeAlternates('/case-studies', 'en').canonical).toBe(`${baseUrl}/case-studies`)
  })

  it('sets x-default to the English URL', () => {
    expect(localeAlternates('', 'en').languages['x-default']).toBe(baseUrl)
  })
})
