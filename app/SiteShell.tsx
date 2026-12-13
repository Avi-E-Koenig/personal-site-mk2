import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import { fontVariables } from '@/app/fonts'
import { RouteFocus } from '@/components/RouteFocus/RouteFocus'
import { SiteFooter } from '@/components/SiteFooter/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader/SiteHeader'
import { SkipLink } from '@/components/SkipLink/SkipLink'
import { themeScript } from '@/lib/theme'
import '@/styles/tokens.css'
import '@/styles/base.css'
import styles from './SiteShell.module.css'

/**
 * The whole document around a page: fonts, theme script, skip link, header, <main>, footer.
 * Shared by the [locale] layout and app/global-not-found.tsx, which bypasses that layout.
 */
export async function SiteShell({ locale, children }: { locale: string; children: ReactNode }) {
  const t = await getTranslations({ locale, namespace: 'shell' })

  return (
    // The theme script may add a class before React hydrates; that's expected.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SkipLink label={t('skip')} />
        <SiteHeader locale={locale} />
        {/* tabIndex -1: the skip link can move focus here in every browser */}
        <main id="main" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <SiteFooter locale={locale} />
        <RouteFocus />
      </body>
    </html>
  )
}
