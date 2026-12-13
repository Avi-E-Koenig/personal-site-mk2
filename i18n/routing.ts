import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  // English only for now (ADR 0005). Keep next-intl wired so another locale can be
  // added back without a rewrite; /he URLs 308-redirect in next.config.ts.
  locales: ['en'],
  defaultLocale: 'en',
  // The default locale is unprefixed (/, /case-studies).
  localePrefix: 'as-needed',
})

export type Locale = (typeof routing.locales)[number]
