import { HERO_H1_CLASS } from '@/lib/ui/headings'
import { cn } from '@/lib/utils/cn'

export const FeaturesHero = () => {
  return (
    <section
      className="relative overflow-hidden bg-white"
      aria-label="Features overview"
    >
      <div className="relative mx-auto max-w-[1280px] px-6 pb-20 pt-24 text-center md:pt-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          Why Parceler
        </div>

        <h1 className={cn('mx-auto mt-6 max-w-[820px]', HERO_H1_CLASS)}>
          Everything you need to
          <br />
          <span className="text-orange">track deliveries.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[560px] text-pretty text-[16px] leading-[1.55] text-muted md:text-[17px]">
          Built for shoppers, businesses, and anyone who ships or receives
          packages regularly. Powerful features, beautifully simple interface.
        </p>
      </div>
    </section>
  )
}
