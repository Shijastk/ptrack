import { PageHero } from '@/components/ui/PageHero'
import { BoxIcon } from '@/components/ui/Icons'

interface BlogsListHeroProps {
  total: number
  page: number
  totalPages: number
}

export const BlogsListHero = ({
  total,
  page,
  totalPages,
}: BlogsListHeroProps) => {
  const postsLabel = `${total} ${total === 1 ? 'POST' : 'POSTS'}`

  return (
    <PageHero
      tag={postsLabel}
      tagIcon={
        <BoxIcon
          width={14}
          height={14}
          strokeWidth="2.5"
          aria-hidden="true"
        />
      }
      title="Shipping insights & "
      titleAccent="tracking tips."
      description="Carrier guides, shipping insights, and tracking know-how from the Parceler team. Updated whenever there's something new worth saying."
      ariaLabel="Blog header"
    >
      {totalPages > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
          <Stat value={total} label="Articles" />
          <span aria-hidden className="text-border">
            •
          </span>
          <Stat value={Math.max(totalPages, 1)} label="Pages" />
          <span aria-hidden className="text-border">
            •
          </span>
          <Stat value={page} label="Current page" />
        </div>
      )}
    </PageHero>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span className="text-base font-bold text-navy tabular-nums">{value}</span>
      <span className="text-xs uppercase tracking-wider">{label}</span>
    </span>
  )
}
