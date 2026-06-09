import Image from 'next/image'
import Link from 'next/link'
import {
  CATEGORY_LABELS,
  getInitials,
  isLightColor,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierDirectory'

export function RelatedCarriers({
  carrier,
  related,
}: {
  carrier: DirectoryCarrier
  related: DirectoryCarrier[]
}) {
  if (related.length === 0) return null

  return (
    <section className="border-t border-border bg-bg py-16" data-reveal="up">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-2xl font-extrabold text-navy">
            Other {CATEGORY_LABELS[carrier.category].toLowerCase()} carriers
          </h2>
          <Link
            href="/carriers"
            className="hidden text-sm font-semibold text-orange hover:underline sm:inline"
          >
            All carriers →
          </Link>
        </div>

        <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((c) => (
            <Link
              key={c.id}
              href={`/carriers/${c.id}`}
              className="flex items-center gap-3 rounded-lg px-3 py-3 no-underline transition hover:bg-white"
            >
              {c.logoUrl ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1.5 shadow-sm">
                  <Image
                    src={c.logoUrl}
                    alt={`${c.name} logo`}
                    width={120}
                    height={120}
                    className="h-full w-full object-contain"
                    unoptimized
                  />
                </div>
              ) : (
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                  style={{
                    background: c.color ?? '#F1F5F9',
                    color: c.color && !isLightColor(c.color) ? '#fff' : '#0F172A',
                  }}
                >
                  {getInitials(c.name)}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate font-semibold text-navy">{c.name}</div>
                <div className="truncate text-xs text-muted">{c.country}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
