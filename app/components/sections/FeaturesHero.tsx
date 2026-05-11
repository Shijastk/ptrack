// components/sections/FeaturesHero.tsx
import { LightningIcon } from '@/components/ui/Icons'

export const FeaturesHero = () => {
  return (
    <section
      className="bg-[linear-gradient(160deg,#FFF4ED_0%,#FFFFFF_50%,#F8FAFC_100%)] px-6 pb-14 pt-24 text-center"
      aria-label="Features overview"
    >
      <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-orange-light px-3.5 py-1.5 text-[13px] font-semibold text-orange">
        <LightningIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Why Parceler
      </div>

      <h1 className="mx-auto mb-5 max-w-[720px] text-[clamp(32px,5vw,60px)] font-extrabold leading-[1.1] tracking-[-1.5px] text-navy text-balance">
        Everything You Need to{' '}
        <em className="not-italic text-orange">Track Deliveries</em>
      </h1>

      <p className="mx-auto max-w-[520px] text-[clamp(16px,2vw,19px)] text-muted text-pretty">
        Built for shoppers, businesses, and anyone who ships or receives
        packages regularly. Powerful features, beautifully simple interface.
      </p>
    </section>
  )
}
