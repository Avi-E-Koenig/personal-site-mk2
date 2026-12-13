import { expect, test } from '@playwright/test'

// The résumé link (spec #33, stories 4–6). Whether the PDF came from Drive or the bundled
// copy, the visitor gets a PDF shown inline; the fallback paths are unit-tested (seam 3).
test('/resume.pdf answers with a PDF, shown inline', async ({ request }) => {
  const res = await request.get('/resume.pdf')
  expect(res.status()).toBe(200)
  expect(res.headers()['content-type']).toBe('application/pdf')
  expect(res.headers()['content-disposition']).toBe('inline; filename="Avi-Koenig-Resume.pdf"')
  const body = await res.body()
  expect(body.subarray(0, 5).toString()).toBe('%PDF-')
  expect(body.byteLength).toBeGreaterThan(1000)
})
