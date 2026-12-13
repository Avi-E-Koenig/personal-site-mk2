import { readFile } from 'node:fs/promises'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GET } from './route'

// Seam 3 (spec #33): the résumé route handler with only the outbound Drive fetch mocked.
// The fallback is the real bundled file, read from disk.

const fallback = await readFile('assets/resume-fallback.pdf')
const drivePdf = new Uint8Array(40_000).fill(7)
const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
  fetchMock.mockReset()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

const bytes = async (res: Response) => new Uint8Array(await res.arrayBuffer())

describe('/resume.pdf', () => {
  it("serves Drive's export inline as a PDF, cached for an hour", async () => {
    fetchMock.mockResolvedValue(new Response(drivePdf, { status: 200 }))

    const res = await GET()

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/^https:\/\/docs\.google\.com\/document\/d\/.+\/export\?format=pdf$/),
      { next: { revalidate: 3600 } },
    )
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toBe('application/pdf')
    expect(res.headers.get('content-disposition')).toBe('inline; filename="Avi-Koenig-Resume.pdf"')
    expect(res.headers.get('cache-control')).toBe(
      'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    )
    expect(await bytes(res)).toEqual(drivePdf)
  })

  it('serves the bundled copy, cached briefly, when Drive answers with an error', async () => {
    // a full-size error page, so only the status can tell it apart
    fetchMock.mockResolvedValue(new Response('<p>Not found</p>'.repeat(500), { status: 404 }))

    const res = await GET()

    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toBe('application/pdf')
    expect(res.headers.get('content-disposition')).toBe('inline; filename="Avi-Koenig-Resume.pdf"')
    expect(res.headers.get('cache-control')).toBe('public, max-age=0, s-maxage=300')
    expect(await bytes(res)).toEqual(new Uint8Array(fallback))
  })

  it('serves the bundled copy when Drive sends something too small to be the résumé', async () => {
    fetchMock.mockResolvedValue(new Response(new Uint8Array(999), { status: 200 }))

    const res = await GET()

    expect(res.headers.get('cache-control')).toBe('public, max-age=0, s-maxage=300')
    expect(await bytes(res)).toEqual(new Uint8Array(fallback))
  })

  it('serves the bundled copy when Drive cannot be reached', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'))

    const res = await GET()

    expect(await bytes(res)).toEqual(new Uint8Array(fallback))
  })
})
