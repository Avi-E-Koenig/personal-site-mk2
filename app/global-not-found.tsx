import type { Metadata } from 'next'
import messages from '@/messages/en.json'

// The 404 for every URL no route matches (enabled by experimental.globalNotFound in
// next.config.ts). It bypasses the [locale] layout, so it is a full document of its own:
// lang, landmarks and, from phase 1, the same styles, header and footer as the layout.
// English only, so the strings come straight from the messages file (no request locale here).
export const metadata: Metadata = {
  title: messages.notFound.metaTitle,
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>{messages.notFound.heading}</h1>
          <p>{messages.notFound.body}</p>
        </main>
      </body>
    </html>
  )
}
