import { HomeTracking } from '@/components/sections/HomeTracking'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Features } from '@/components/sections/Features'
import { FeatureShowcase } from '@/components/sections/FeatureShowcase'
import { Carriers } from '@/components/sections/Carriers'
import { CarrierTracking } from '@/components/sections/CarrierTracking'
import { OrderTracking } from '@/components/sections/OrderTracking'
import { AppDownload } from '@/components/sections/AppDownload'
import { FromBlog } from '@/components/sections/FromBlog'
import { FAQ } from '@/components/sections/FAQ'

export default function Home() {
  return (
    <>
      <HomeTracking />
      <FeatureShowcase />
      <Features />
      <HowItWorks />
      <Carriers />
      <CarrierTracking />
      <OrderTracking />
      <AppDownload />
      <FromBlog />
      <FAQ />
    </>
  )
}
