import { Frank_Ruhl_Libre, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'

// Self-hosted at build time by next/font (no request to Google at runtime, so the CSP stays
// 'self'). Only the weights the design uses; each is preloaded, because the last weight to
// arrive is the one that shifts layout. The CSS variables feed --serif/--sans/--mono in
// styles/tokens.css.
export const serif = Frank_Ruhl_Libre({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  variable: '--font-serif',
})

export const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-sans',
})

export const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-mono',
})

/** Class names that set the three font variables; put on <html>. */
export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`
