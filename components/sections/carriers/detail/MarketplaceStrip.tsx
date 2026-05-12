import { MARKETPLACES } from '@/features/carriers/utils/marketplaces'

export function MarketplaceStrip() {
  return (
    <section className="border-y border-border bg-bg py-10" data-reveal="fade">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-3 gap-y-2 px-6 text-sm text-muted">
        <span className="font-semibold text-slate">Trusted on orders from</span>
        {MARKETPLACES.map((m, i) => (
          <span key={m} className="flex items-center gap-3">
            <span className="font-medium text-slate">{m}</span>
            {i < MARKETPLACES.length - 1 && <span className="text-border">·</span>}
          </span>
        ))}
      </div>
    </section>
  )
}
