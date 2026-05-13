'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/shared/utils/cn'

export interface TocItem {
  id: string
  label: string
}

interface LegalTocProps {
  items: TocItem[]
  label?: string
}

export const LegalToc = ({ items, label = 'On this page' }: LegalTocProps) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '')

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav aria-label={label} className="text-sm">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[1.4px] text-muted">
        {label}
      </p>
      <ul className="space-y-1 border-l border-border">
        {items.map((item, index) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  '-ml-px flex items-start gap-3 border-l-2 py-1.5 pl-4 pr-2 transition-colors',
                  isActive
                    ? 'border-orange font-semibold text-orange'
                    : 'border-transparent text-muted hover:border-border hover:text-navy',
                )}
              >
                <span
                  className={cn(
                    'shrink-0 text-[11px] font-semibold tabular-nums',
                    isActive ? 'text-orange' : 'text-muted/70',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug">{item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
