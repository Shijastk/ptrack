import { HowItWorksHero } from '@/components/sections/HowItWorksHero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FeaturesStats } from '@/components/sections/FeaturesStats'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { webPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Learn how Parceler tracks your packages in three simple steps — enter your tracking number, select your carrier, and get real-time delivery updates.'

export const metadata = buildPageMetadata({
  title: 'How It Works',
  description: DESCRIPTION,
  path: '/how-it-works',
})

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'How Parceler Works',
          description: DESCRIPTION,
          path: '/how-it-works',
        })}
      />
      <HowItWorksHero />
      <FeaturesStats />
      <HowItWorks />
    </>
  )
}
