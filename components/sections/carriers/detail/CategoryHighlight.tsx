import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import { getCategoryProfile } from '@/features/carriers/utils/carrierTheme'
import { CheckIcon } from '@/components/ui/Icons'

/**
 * Category-specific highlight band. Copy and emphasis change with the carrier's
 * category (express / postal / regional), and the accent is the carrier's own
 * brand color — so this section reads differently on every page.
 */
export function CategoryHighlight({
  carrier,
  accent,
}: {
  carrier: DirectoryCarrier
  accent: string
}) {
  const { highlight } = getCategoryProfile(carrier.category)

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16" data-reveal="up">
      <div className="overflow-hidden rounded-3xl border border-border bg-white">
        <div className="px-7 py-9 md:px-10 md:py-10">
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: accent }}
          >
            {highlight.label}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">
            {highlight.title}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            {highlight.blurb.replace(/\{name\}/g, carrier.name)}
          </p>

          <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {highlight.points.map((point) => (
              <div key={point.title} className="flex gap-3">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${accent}1A`, color: accent }}
                >
                  <CheckIcon className="h-3.5 w-3.5" strokeWidth="3" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy">{point.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
