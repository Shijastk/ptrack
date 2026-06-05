import { HomeTracking } from '@/components/sections/HomeTracking'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Features } from '@/components/sections/Features'
import { FeatureShowcase } from '@/components/sections/FeatureShowcase'
import { Carriers } from '@/components/sections/Carriers'
import { CarrierTracking } from '@/components/sections/CarrierTracking'
import { OrderTracking } from '@/components/sections/OrderTracking'
import { AppDownload } from '@/components/sections/AppDownload'
import { FromBlog } from '@/components/sections/FromBlog'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { softwareApplicationLd, webPageLd } from '@/lib/seo/jsonLd'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/constants'

export const metadata = {
  ...buildPageMetadata({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: '/',
  }),
  // SITE_TITLE already carries the brand, so bypass the "%s · Parceler" template.
  title: { absolute: SITE_TITLE },
}

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: SITE_TITLE,
          description: SITE_DESCRIPTION,
          path: '/',
        })}
      />
      <JsonLd data={softwareApplicationLd} />
      <HomeTracking />
      <FeatureShowcase />
      <Features />
      <HowItWorks />
      <Carriers />
      <CarrierTracking />
      <OrderTracking />
      <AppDownload />
      <FromBlog />
    </>
  )
}
