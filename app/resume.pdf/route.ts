import { readFile } from 'node:fs/promises'
import path from 'node:path'

/**
 * /resume.pdf: Avi's résumé, exported live from its Google Doc, so an edit in Docs reaches
 * the site within the hour with no redeploy (ADR 0003, as carried into the rebuild by ADR
 * 0009). If Drive fails or sends something too small to be the résumé, a bundled
 * last-known-good copy answers instead, so the link never breaks (spec #33, story 6).
 *
 * The folder is named resume.pdf, so the route is the URL: no rewrite, and the proxy's
 * matcher skips it (it has a dot).
 */

// A fixed source, not configuration: the Doc's id and Google's export URL for it.
const exportUrl =
  'https://docs.google.com/document/d/1A1Zofx_sQu0cIhby_yQjElr3sw2W7i3H/export?format=pdf'

// The bundled copy sits outside public/, so it isn't a second URL of its own. Read through
// process.cwd() so Next's output tracing ships it with the function.
const fallbackPath = path.join(process.cwd(), 'assets', 'resume-fallback.pdf')

// A one-page PDF export is tens of kB; an error page or empty body is far smaller.
const minBytes = 1000

const inline = 'inline; filename="Avi-Koenig-Resume.pdf"'

function pdf(body: ArrayBuffer | Buffer, cacheControl: string) {
  return new Response(new Uint8Array(body), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': inline,
      'Cache-Control': cacheControl,
    },
  })
}

export async function GET() {
  try {
    // Next keeps a 200 from Drive in its data cache for an hour; anything else isn't cached,
    // so the next request asks Drive again.
    const res = await fetch(exportUrl, { next: { revalidate: 3600 } })
    if (!res.ok) throw new Error(`Drive export: ${res.status}`)
    const body = await res.arrayBuffer()
    if (body.byteLength < minBytes) throw new Error(`Drive export: only ${body.byteLength} bytes`)

    // The CDN keeps it an hour, then serves the old copy for up to a day while it refetches.
    return pdf(body, 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400')
  } catch (error) {
    console.error('resume.pdf: serving the fallback', error)
    // Cached for 5 minutes only, so Drive is tried again soon.
    return pdf(await readFile(fallbackPath), 'public, max-age=0, s-maxage=300')
  }
}
