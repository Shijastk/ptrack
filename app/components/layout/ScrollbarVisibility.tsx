// components/layout/ScrollbarVisibility.tsx
'use client'

import { useEffect } from 'react'

export function ScrollbarVisibility() {
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null
    const root = document.documentElement

    const onScroll = () => {
      root.classList.add('is-scrolling')
      if (timeout) clearTimeout(timeout)
      timeout = setTimeout(() => root.classList.remove('is-scrolling'), 800)
    }

    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true })
      if (timeout) clearTimeout(timeout)
    }
  }, [])

  return null
}
