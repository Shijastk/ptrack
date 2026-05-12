import { LightningIcon } from '@/components/ui/Icons'
import { PageHero } from '@/components/ui/PageHero'

export const FeaturesHero = () => {
  return (
    <PageHero
      ariaLabel="Features overview"
      tag="Why Parceler"
      tagIcon={<LightningIcon className="h-3.5 w-3.5" aria-hidden="true" />}
      title="Everything You Need to"
      titleAccent="Track Deliveries"
      description="Built for shoppers, businesses, and anyone who ships or receives packages regularly. Powerful features, beautifully simple interface."
    />
  )
}
