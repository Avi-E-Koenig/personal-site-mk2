import { describe, expect, it } from 'vitest'
import { resolveRedirect } from './redirects'

// ADR 0010: every redirect is one hop, decided here. e2e/redirects.spec.ts checks the wire.

describe('resolveRedirect', () => {
  it('leaves a final URL alone', () => {
    expect(resolveRedirect('/')).toBeNull()
    expect(resolveRedirect('/case-studies/cutting-optimization')).toBeNull()
    expect(resolveRedirect('/enx')).toBeNull()
  })

  it('drops a legacy prefix and trailing slashes with a 308', () => {
    expect(resolveRedirect('/en/x/')).toEqual({ pathname: '/x', hash: '', status: 308 })
    expect(resolveRedirect('/HE')).toEqual({ pathname: '/', hash: '', status: 308 })
  })

  it.each([
    ['/resume', '/resume.pdf', '', 308],
    ['/services', '/', '', 307],
    ['/mindset', '/', 'how', 307],
    ['/contact', '/', 'contact', 307],
    ['/case-studies', '/', 'work', 308],
  ] as const)('maps the old %s in one hop from every form', (old, pathname, hash, status) => {
    for (const form of [old, `${old}/`, `/en${old}`, `/he${old}/`, `/EN${old.toUpperCase()}/`]) {
      expect(resolveRedirect(form), form).toEqual({ pathname, hash, status })
    }
  })

  it('matches an old route as a whole path only', () => {
    expect(resolveRedirect('/case-studies/cutting-optimization/')).toEqual({
      pathname: '/case-studies/cutting-optimization',
      hash: '',
      status: 308,
    })
    expect(resolveRedirect('/resumes')).toBeNull()
  })
})
