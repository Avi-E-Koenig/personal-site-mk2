import { ViewTransition } from 'react'

/**
 * Crossfades page content on route changes (links and Back/Forward) using the
 * browser View Transitions API. Unsupported browsers switch instantly.
 * Animation styles: `.page-fade` in globals.css.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="page-fade">{children}</ViewTransition>
}
