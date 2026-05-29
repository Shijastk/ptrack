import { MARKETPLACES } from '@/features/carriers/utils/marketplaces'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function MarketplaceStrip() {
  return (
    <section className="border-y border-border bg-bg py-10" data-reveal="fade">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-6 px-6 sm:flex-row sm:justify-center sm:gap-x-10">
        <span className="shrink-0 text-sm font-semibold text-slate">
          Trusted on orders from
        </span>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {MARKETPLACES.map((m) => (
            <li key={m.name} className="flex h-7 items-center">
              <BrandLogo
                domain={m.domain}
                name={m.name}
                size={128}
                className="h-7 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
