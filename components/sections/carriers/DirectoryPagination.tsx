import { cn } from '@/shared/utils/cn'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons'

interface DirectoryPaginationProps {
  page: number
  totalPages: number
  onPageChange: (p: number) => void
}

export function DirectoryPagination({
  page,
  totalPages,
  onPageChange,
}: DirectoryPaginationProps) {
  if (totalPages <= 1) return null

  const getPages = (): (number | '...')[] => {
    const pages: (number | '...')[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (page > 3) pages.push('...')
      const start = Math.max(2, page - 1)
      const end = Math.min(totalPages - 1, page + 1)
      for (let i = start; i <= end; i++) pages.push(i)
      if (page < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  return (
    <div className="mt-9 flex items-center justify-center gap-1">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-slate transition-all duration-150 hover:enabled:border-orange hover:enabled:text-orange active:enabled:scale-90 active:enabled:bg-orange-light disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeftIcon width={16} height={16} strokeWidth="2.5" />
      </button>

      {getPages().map((p, i) =>
        p === '...' ? (
          <span
            key={`d${i}`}
            className="flex h-9 w-9 items-center justify-center text-sm tracking-[2px] text-muted"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-sm font-semibold text-slate transition-all duration-150 hover:border-orange hover:text-orange active:scale-90',
              p === page &&
                'border-navy bg-navy text-white shadow-sm hover:border-navy hover:text-white',
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-slate transition-all duration-150 hover:enabled:border-orange hover:enabled:text-orange active:enabled:scale-90 active:enabled:bg-orange-light disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRightIcon width={16} height={16} strokeWidth="2.5" />
      </button>
    </div>
  )
}
