// components/sections/HowItWorksHero.tsx
import { StarIcon } from '@/components/ui/Icons'

export const HowItWorksHero = () => {
  return (
    <section
      className="bg-[linear-gradient(160deg,#FFF4ED_0%,#FFFFFF_50%,#F8FAFC_100%)] px-6 pb-14 pt-24 text-center"
      aria-label="How Parceler works overview"
    >
      <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-orange-light px-3.5 py-1.5 text-[13px] font-semibold text-orange">
        <StarIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Simple Process
      </div>

      <h1 className="mx-auto mb-5 max-w-[720px] text-[clamp(32px,5vw,60px)] font-extrabold leading-[1.1] tracking-[-1.5px] text-navy text-balance">
        Track Any Shipment in{' '}
        <em className="not-italic text-orange">Three Simple Steps</em>
      </h1>

      <p className="mx-auto max-w-[520px] text-[clamp(16px,2vw,19px)] text-muted text-pretty">
        No account needed for quick lookups. Paste a tracking number, pick the
        carrier, and watch your package move in real time across 3,200+
        couriers worldwide.
      </p>
    </section>
  )
}
