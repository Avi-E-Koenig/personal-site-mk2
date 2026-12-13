import { Frank_Ruhl_Libre, IBM_Plex_Mono } from 'next/font/google'
import localFont from 'next/font/local'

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

// IBM Plex Sans is self-hosted from a file we keep, not fetched by next/font/google: Google
// picks the file by user agent, and next/font asks as Chrome 104, which gets a compatibility
// build whose 500/600 weights Chromium draws about 5% wider than the current file (Firefox
// and WebKit draw both alike). This is Google's current Latin file (v23, one variable file
// for weights 400–600), so every engine matches the prototype (ADR 0008). Licence: OFL,
// next to the file.
export const sans = localFont({
  src: './fonts/ibm-plex-sans-latin-var.woff2',
  weight: '400 600',
  display: 'swap',
  variable: '--font-sans',
  adjustFontFallback: 'Arial',
})

export const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-mono',
})

/** Class names that set the three font variables; put on <html>. */
export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`
