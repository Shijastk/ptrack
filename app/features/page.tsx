import { FeaturesHero } from '@/components/sections/FeaturesHero'
import { FeaturesStats } from '@/components/sections/FeaturesStats'
import { FeatureRows } from '@/components/sections/FeatureRows'
import { FeaturesCTA } from '@/components/sections/FeaturesCTA'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { webPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Everything you need to track deliveries: 3,200+ carriers, instant push notifications, full delivery timeline, share tracking, and privacy-first design.'

export const metadata = buildPageMetadata({
  title: 'Features',
  description: DESCRIPTION,
  path: '/features',
})

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Parceler Features',
          description: DESCRIPTION,
          path: '/features',
        })}
      />
      <FeaturesHero />
      <FeaturesStats />
      <FeatureRows />
      <HowItWorks />
      <FeaturesCTA />
    </>
  )
}
