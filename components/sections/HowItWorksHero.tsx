import { HERO_H1_CLASS } from '@/lib/ui/headings'
import { cn } from '@/lib/utils/cn'

export const HowItWorksHero = () => {
  return (
    <section
      className="relative overflow-hidden bg-white"
      aria-label="How Parceler works overview"
    >
      <div className="relative mx-auto max-w-[1280px] px-6 pb-20 pt-24 text-center md:pt-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          Simple process
        </div>

        <h1 className={cn('mx-auto mt-6 max-w-[820px]', HERO_H1_CLASS)}>
          Track any shipment in
          <br />
          <span className="text-orange">three simple steps.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[600px] text-pretty text-[16px] leading-[1.55] text-muted md:text-[17px]">
          No account needed for quick lookups. Paste a tracking number, pick the
          carrier, and watch your package move in real time across 3,200+
          couriers worldwide.
        </p>
      </div>
    </section>
  )
}
