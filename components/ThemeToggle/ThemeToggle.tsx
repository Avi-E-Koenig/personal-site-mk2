'use client'

import { useSyncExternalStore } from 'react'
import { applyTheme, isDarkNow, writeSettings } from '@/lib/theme'
import styles from './ThemeToggle.module.css'

const darkQuery = '(prefers-color-scheme: dark)'

// Re-render when the <html> class changes (this button, another tab's choice applied on
// reload) or when the OS switches between light and dark.
function subscribe(onChange: () => void) {
  const media = matchMedia(darkQuery)
  media.addEventListener('change', onChange)
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['class'] })
  return () => {
    media.removeEventListener('change', onChange)
    observer.disconnect()
  }
}

const getSnapshot = () => isDarkNow(document.documentElement, matchMedia(darkQuery).matches)

// The server can't know the theme, so it renders the button hidden (as the prototype
// does). It appears once JavaScript runs, which is also when it starts to work.
const getServerSnapshot = () => null

type Props = { toDark: string; toLight: string }

/** Switches between light and dark and remembers the choice. The accessible name says
 *  what pressing it does ("Switch to dark theme"), not the current state. */
export function ThemeToggle({ toDark, toLight }: Props) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  function toggle() {
    const next = dark ? 'light' : 'dark'
    applyTheme(document.documentElement, next)
    writeSettings(localStorage, { theme: next })
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      hidden={dark === null}
      aria-label={dark ? toLight : toDark}
      onClick={toggle}
    >
      {/* half-filled circle, from the prototype */}
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  )
}
