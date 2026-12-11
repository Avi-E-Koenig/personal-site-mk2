import { ViewTransition } from 'react'

/**
 * Fades the old page out, then the new page in, on link navigation, using the
 * browser View Transitions API. Unsupported browsers switch instantly.
 * Animation styles: `.page-fade` in globals.css.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="page-fade">{children}</ViewTransition>
}
