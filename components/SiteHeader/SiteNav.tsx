'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './SiteHeader.module.css'

type Props = {
  label: string
  items: { work: string; mindset: string; resume: string; contact: string }
}

/**
 * Main navigation. Work, Mindset and Contact are sections of Home; Résumé is the PDF
 * (served from phase 4). Work is the current page on any case study.
 * Plain next/link is enough with one unprefixed locale; a second locale would switch these
 * to next-intl's locale-aware Link (ADR 0007).
 */
export function SiteNav({ label, items }: Props) {
  const pathname = usePathname()
  const onCaseStudy = pathname.startsWith('/case-studies')

  return (
    <nav className={styles.nav} aria-label={label}>
      <ul className={styles.navList}>
        <li>
          <Link href="/#work" aria-current={onCaseStudy ? 'page' : undefined}>
            {items.work}
          </Link>
        </li>
        <li>
          <Link href="/#how">{items.mindset}</Link>
        </li>
        <li>
          {/* a file, not a page: a plain link, so Next doesn't try to prefetch it */}
          <a href="/resume.pdf">{items.resume}</a>
        </li>
        <li>
          <Link href="/#contact">{items.contact}</Link>
        </li>
      </ul>
    </nav>
  )
}
