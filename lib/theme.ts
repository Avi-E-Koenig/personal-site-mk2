// Theme choice: light, dark, or follow the system (the default). Applied as a class on <html>
// ('light' / 'dark', none for system), which styles/tokens.css reads.

export type ThemeChoice = 'system' | 'light' | 'dark'

/** Everything the site remembers in the browser. One key, one JSON object, so a later
 *  setting is a new field rather than a new key. */
export type Settings = { theme: ThemeChoice }

export const SETTINGS_KEY = 'avi-koenig:settings'

/** The stored JSON object as is, or {} when missing, unreadable or not an object. */
function readStored(storage: Storage): Record<string, unknown> {
  try {
    const stored: unknown = JSON.parse(storage.getItem(SETTINGS_KEY) ?? '{}')
    return stored && typeof stored === 'object' && !Array.isArray(stored)
      ? (stored as Record<string, unknown>)
      : {}
  } catch {
    return {}
  }
}

/** Saves a change over what is stored, keeping keys this version doesn't know (a newer
 *  or older version of the site may have written them). Storage can be blocked (private
 *  mode, policy): the choice then lasts until the page is left. */
export function writeSettings(storage: Storage, change: Partial<Settings>) {
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify({ ...readStored(storage), ...change }))
  } catch {}
}

/** Sets the class tokens.css reads. 'system' removes both, so the OS setting applies. */
export function applyTheme(root: HTMLElement, theme: ThemeChoice) {
  root.classList.remove('light', 'dark')
  if (theme !== 'system') root.classList.add(theme)
}

/** Whether the page is dark right now: a stored dark choice, or the OS setting when none. */
export function isDarkNow(root: HTMLElement, prefersDark: boolean) {
  return root.classList.contains('dark') || (!root.classList.contains('light') && prefersDark)
}

/**
 * Runs inline in <head>, before the body paints, so a stored choice never flashes the other
 * theme. This is where settings are read, merged with the default: the stored theme is used
 * only if it is 'light' or 'dark'; anything else (missing, invalid, broken JSON, blocked
 * storage) leaves the default, the system theme. Plain ES5: it runs before any bundle loads.
 */
export const themeScript = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  SETTINGS_KEY,
)})||'{}');var t=s&&s.theme;if(t==='light'||t==='dark')document.documentElement.classList.add(t)}catch(e){}})()`
