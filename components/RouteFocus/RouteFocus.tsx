'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * After a client-side navigation, moves focus to where the visitor arrived (spec #33, story
 * 26): the #hash target if the link had one (Back to work → Home's #work), otherwise the new
 * page's h1. Without this, focus falls back to <body> and the next Tab starts at the skip
 * link. Next's own route announcer already reads out the new title (story 29).
 * Not on the first load: a fresh page starts at the top, as browsers do.
 */
export function RouteFocus() {
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const id = decodeURIComponent(location.hash.slice(1))
    const target = (id && document.getElementById(id)) || document.querySelector('main h1')
    if (!(target instanceof HTMLElement)) return
    // a heading or section isn't a control: focusable from script only, and no ring
    // (styles/base.css, [data-route-focus])
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1
    target.dataset.routeFocus = ''
    // Next has already scrolled to the page top or the hash target
    target.focus({ preventScroll: true })
  }, [pathname])

  return null
}
