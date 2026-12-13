import { IBM_Plex_Mono } from 'next/font/google'
import localFont from 'next/font/local'

// Self-hosted at build time by next/font (no request to Google at runtime, so the CSP stays
// 'self'). Only the weights the design uses; each Latin file is preloaded, because the last
// weight to arrive is the one that shifts layout. The CSS variables feed --serif/--sans/--mono
// in styles/tokens.css.

// Frank Ruhl Libre is self-hosted too, for the same reason as Plex Sans below: the file
// next/font/google receives draws about 1% wider in Chromium than Google's current one, which
// rewraps headings (the case study's h1 took 3 lines at 1440px, the prototype's 2). These are
// Google's current files (v23, weight 500): the Latin one, preloaded, and the Latin Extended
// one, which Google's CSS draws ₪ (U+20AA) from. Licence: OFL, next to the files (ADR 0008).
export const serif = localFont({
  src: './fonts/frank-ruhl-libre-500-latin.woff2',
  weight: '500',
  display: 'swap',
  variable: '--font-serif',
  adjustFontFallback: 'Times New Roman',
})

// Not preloaded, and limited to Google's Latin Extended range: browsers fetch it only on a page
// that uses one of those characters (today the case study's ₪). It comes first in --serif
// (styles/tokens.css) and has no fallback face of its own, so a character in its range never
// stops at the Latin face's Times New Roman fallback, which has ₪ on Windows.
export const serifExt = localFont({
  src: './fonts/frank-ruhl-libre-500-latin-ext.woff2',
  weight: '500',
  display: 'swap',
  variable: '--font-serif-ext',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
    },
  ],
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
export const fontVariables = `${serif.variable} ${serifExt.variable} ${sans.variable} ${mono.variable}`
