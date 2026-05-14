import Link from 'next/link'
import { cn } from '@/shared/utils/cn'

interface PaginationProps {
  page: number
  totalPages: number
  buildHref: (page: number) => string
  className?: string
}

export const Pagination = ({
  page,
  totalPages,
  buildHref,
  className,
}: PaginationProps) => {
  if (totalPages <= 1) return null

  const pages = buildPageList(page, totalPages)
  const hasPrev = page > 1
  const hasNext = page < totalPages

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        'mt-12 flex flex-wrap items-center justify-center gap-2',
        className,
      )}
    >
      <PageLink
        href={hasPrev ? buildHref(page - 1) : undefined}
        label="Previous"
        compact
      />

      {pages.map((p, index) =>
        p === '…' ? (
          <span
            key={`gap-${index}`}
            aria-hidden
            className="px-2 text-sm text-muted"
          >
            …
          </span>
        ) : (
          <PageLink
            key={p}
            href={p === page ? undefined : buildHref(p)}
            label={String(p)}
            isActive={p === page}
            aria-current={p === page ? 'page' : undefined}
          />
        ),
      )}

      <PageLink
        href={hasNext ? buildHref(page + 1) : undefined}
        label="Next"
        compact
      />
    </nav>
  )
}

interface PageLinkProps {
  href?: string
  label: string
  isActive?: boolean
  compact?: boolean
  'aria-current'?: 'page'
}

function PageLink({
  href,
  label,
  isActive,
  compact,
  ...aria
}: PageLinkProps) {
  const classes = cn(
    'inline-flex h-9 min-w-9 items-center justify-center rounded-[10px] border border-border bg-white px-3 text-sm font-medium transition-colors',
    compact && 'px-4',
    isActive
      ? 'border-orange bg-orange text-white'
      : 'text-navy hover:border-orange hover:text-orange',
    !href && 'pointer-events-none opacity-50',
  )

  if (!href) {
    return (
      <span className={classes} aria-disabled="true">
        {label}
      </span>
    )
  }

  return (
    <Link href={href} className={classes} {...aria}>
      {label}
    </Link>
  )
}

function buildPageList(page: number, totalPages: number): Array<number | '…'> {
  const max = totalPages
  const result: Array<number | '…'> = []
  const window = 1

  const add = (value: number | '…') => {
    if (result[result.length - 1] !== value) result.push(value)
  }

  for (let i = 1; i <= max; i++) {
    const isEdge = i === 1 || i === max
    const inWindow = Math.abs(i - page) <= window
    if (isEdge || inWindow) {
      add(i)
    } else if (result[result.length - 1] !== '…') {
      add('…')
    }
  }

  return result
}
