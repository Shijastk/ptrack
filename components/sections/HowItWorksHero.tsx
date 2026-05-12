import { StarIcon } from '@/components/ui/Icons'
import { PageHero } from '@/components/ui/PageHero'

export const HowItWorksHero = () => {
  return (
    <PageHero
      ariaLabel="How Parceler works overview"
      tag="Simple Process"
      tagIcon={<StarIcon className="h-3.5 w-3.5" aria-hidden="true" />}
      title="Track Any Shipment in"
      titleAccent="Three Simple Steps"
      description="No account needed for quick lookups. Paste a tracking number, pick the carrier, and watch your package move in real time across 3,200+ couriers worldwide."
    />
  )
}
