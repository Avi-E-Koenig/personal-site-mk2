'use client'

import { useEffect } from 'react'

/**
 * React renders Back/Forward synchronously, which skips View Transitions.
 * Mark those navigations on <html> so CSS can play a fade-in instead.
 */
export default function PopNavFlag() {
  useEffect(() => {
    const root = document.documentElement
    let timer: ReturnType<typeof setTimeout> | undefined
    const onPopState = () => {
      root.dataset.nav = 'pop'
      clearTimeout(timer)
      timer = setTimeout(() => delete root.dataset.nav, 600)
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      clearTimeout(timer)
    }
  }, [])
  return null
}
