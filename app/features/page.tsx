// app/features/page.tsx
import type { Metadata } from 'next'
import { FeaturesHero } from '@/components/sections/FeaturesHero'
import { FeaturesStats } from '@/components/sections/FeaturesStats'
import { FeatureRows } from '@/components/sections/FeatureRows'
import { FeaturesCTA } from '@/components/sections/FeaturesCTA'
import { HowItWorks } from '@/components/sections/HowItWorks'

export const metadata: Metadata = {
  title: 'Features — Parceler',
  description:
    'Everything you need to track deliveries: 3,200+ carriers, instant push notifications, full delivery timeline, share tracking, and privacy-first design.',
  alternates: { canonical: '/features' },
}

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <FeaturesStats />
      <FeatureRows />
      <HowItWorks />
      <FeaturesCTA />
    </>
  )
}
