// app/how-it-works/page.tsx
import type { Metadata } from 'next'
import { HowItWorksHero } from '@/components/sections/HowItWorksHero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FeaturesStats } from '@/components/sections/FeaturesStats'

export const metadata: Metadata = {
  title: 'How It Works — Parceler',
  description:
    'Learn how Parceler tracks your packages in three simple steps — enter your tracking number, select your carrier, and get real-time delivery updates.',
  alternates: { canonical: '/how-it-works' },
}

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <FeaturesStats />
      <HowItWorks />
    </>
  )
}
