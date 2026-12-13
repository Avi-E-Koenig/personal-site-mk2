'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { rememberLink, returnLink } from './returnLink'

/**
 * After a client-side navigation, moves focus to where the visitor arrived (spec #33, story
 * 26): the #hash target if the link had one (Back to work → Home's #work), otherwise the new
 * page's h1. Without this, focus falls back to <body> and the next Tab starts at the skip
 * link. Next's own route announcer already reads out the new title (story 29).
 * On Back or Forward, focus returns to the link the visitor left that page by, if it is still
 * there (#43): the next Tab carries on from where they were.
 * Not on the first load: a fresh page starts at the top, as browsers do.
 */
export function RouteFocus() {
  const pathname = usePathname()
  const first = useRef(true)
  // Set by popstate (capture phase: before Next's own listener starts rendering the page it
  // goes back or forward to), and cleared by the next link click. Not by this effect: Back
  // pressed before a pushed page has rendered fires popstate first, and that page's effect
  // would use up the flag meant for the page Back leads to.
  const traversal = useRef(false)

  useEffect(() => {
    const onPopState = () => {
      traversal.current = true
    }
    // Capture phase: runs before next/link's own handler starts the navigation. Enter on a
    // focused link fires click too, so keyboard visitors are covered.
    const onClick = (event: MouseEvent) => {
      // a push is coming, not a traversal (a hash-only Back may have left the flag set)
      traversal.current = false
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return // a new tab or window: this page stays where it is
      const link = (event.target as Element | null)?.closest?.('a[href]')
      if (link instanceof HTMLAnchorElement && !link.target && !link.hasAttribute('download'))
        rememberLink(link)
    }
    addEventListener('popstate', onPopState, { capture: true })
    document.addEventListener('click', onClick, { capture: true })
    return () => {
      removeEventListener('popstate', onPopState, { capture: true })
      document.removeEventListener('click', onClick, { capture: true })
    }
  }, [])

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }

    // Next has already restored the scroll position (a traversal) or scrolled to the page top
    // or the hash target, so none of these scroll
    const link = traversal.current && returnLink()
    if (link) {
      // a control, so it shows its ring like any keyboard focus
      // focusVisible (all three engines) shows the ring even when the visitor clicked their way
      // here; TypeScript's DOM types lack it so far
      link.focus({ preventScroll: true, focusVisible: true } as FocusOptions)
      return
    }

    const id = decodeURIComponent(location.hash.slice(1))
    const target = (id && document.getElementById(id)) || document.querySelector('main h1')
    if (!(target instanceof HTMLElement)) return
    // a heading or section isn't a control: focusable from script only, and no ring
    // (styles/base.css, [data-route-focus])
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1
    target.dataset.routeFocus = ''
    target.focus({ preventScroll: true })
  }, [pathname])

  return null
}
