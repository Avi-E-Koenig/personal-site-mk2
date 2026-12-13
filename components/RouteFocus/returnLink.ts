/**
 * Remembers which link a visitor left each page by, so Back and Forward can put focus on it
 * again (#43). Kept in sessionStorage, keyed by the full URL left (path, query and hash), so
 * it lasts as long as the tab's history and no longer.
 *
 * Not in history.state: Next's router owns that object and rewrites it on its own
 * replaceState calls (monitor review, 2026-12-13).
 */

const prefix = 'route-focus:'

type Stored = { href: string; index: number }

const here = () => prefix + location.pathname + location.search + location.hash

// Links with this exact target, in document order. Home has two to the case study (the
// featured card's button and the More work card), so the index tells them apart.
const linksTo = (href: string) =>
  [...document.querySelectorAll<HTMLAnchorElement>('a[href]')].filter((a) => a.href === href)

/** Call when a link is followed: stores it against the page being left. */
export function rememberLink(link: HTMLAnchorElement) {
  // only links that stay on this site: anything else leaves the app and its history
  if (link.origin !== location.origin) return
  const value: Stored = { href: link.href, index: linksTo(link.href).indexOf(link) }
  try {
    sessionStorage.setItem(here(), JSON.stringify(value))
  } catch {
    // storage full or blocked: the enhancement is lost, nothing else
  }
}

/** The link the visitor left this page by, if it is still there and visible. */
export function returnLink(): HTMLAnchorElement | null {
  let stored: Stored
  try {
    const raw = sessionStorage.getItem(here())
    if (!raw) return null
    stored = JSON.parse(raw) as Stored
  } catch {
    return null
  }
  const links = linksTo(stored.href)
  // the same link if the page still has as many, otherwise the first with that target
  const link = links[stored.index] ?? links[0]
  return link?.checkVisibility() ? link : null
}
