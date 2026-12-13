import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  // English only for now. A Portuguese locale ('pt') may be added later (ADR 0007): add it
  // here and a messages/pt.json. With 'as-needed', English URLs stay unprefixed (/, /case-studies)
  // and only the new locale gets a prefix (/pt/...), so no English URL changes.
  locales: ['en'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // One locale means nothing to remember: no NEXT_LOCALE cookie on every response.
  localeCookie: false,
})

export type Locale = (typeof routing.locales)[number]
