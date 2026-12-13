'use client'

import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import styles from './SiteHeader.module.css'

type Props = {
  label: string
  items: { work: string; mindset: string; resume: string; contact: string }
}

/**
 * Main navigation. Work, Mindset and Contact are sections of Home; Résumé is the PDF
 * (app/resume.pdf). On a case study, Work is marked current with aria-current="true", not
 * "page": the link goes to Home's #work, not to the page being read (the breadcrumb marks that).
 * Plain next/link is enough with one unprefixed locale; a second locale would switch these
 * to next-intl's locale-aware Link (ADR 0007).
 */
export function SiteNav({ label, items }: Props) {
  // The first route segment under the [locale] layout, which renders this nav. Not
  // usePathname(): next-intl rewrites '/case-studies/…' to '/en/case-studies/…' internally,
  // and the prerendered page sees that path.
  const onCaseStudy = useSelectedLayoutSegment() === 'case-studies'

  return (
    <nav className={styles.nav} aria-label={label}>
      <ul className={styles.navList}>
        <li>
          <Link href="/#work" aria-current={onCaseStudy ? 'true' : undefined}>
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
