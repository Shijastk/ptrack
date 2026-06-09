'use client'

import { useEffect } from 'react'

export function RevealOnScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.classList.add('is-revealed')
      })
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )

    const observe = () => {
      document
        .querySelectorAll('[data-reveal]:not(.is-revealed)')
        .forEach((el) => io.observe(el))
    }

    observe()

    const mo = new MutationObserver(observe)
    mo.observe(document.body, { subtree: true, childList: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
