import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './Button.module.css'

type Props = {
  href: string
  variant: 'primary' | 'secondary'
  children: ReactNode
}

/**
 * A link that looks like a button. Every "button" in the design goes somewhere, so it is an
 * <a> (role link): Enter follows it and screen readers announce a link, which matches what
 * it does. Real actions (the theme toggle) stay <button>.
 */
export function Button({ href, variant, children }: Props) {
  return (
    <Link className={`${styles.btn} ${styles[variant]}`} href={href}>
      {children}
    </Link>
  )
}
