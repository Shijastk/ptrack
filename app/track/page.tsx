import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { JsonLd } from '@/components/seo/JsonLd'
import { BoxIcon, ArrowRightIcon } from '@/components/ui/Icons'
import { TRACK_BRANDS } from '@/features/track/data/brands'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, collectionPageLd, itemListLd } from '@/lib/seo/jsonLd'

export const metadata: Metadata = buildPageMetadata({
  title: 'Order Tracking by Store',
  description:
    'Track orders from AliExpress, Temu, SHEIN, Amazon, Shopee and eBay in one place. Enter your tracking number to see live status and estimated delivery across 3,200+ carriers.',
  path: '/track',
  keywords: [
    'order tracking',
    'track my order',
    'package tracking',
    'aliexpress tracking',
    'temu tracking',
    'shein tracking',
  ],
})

export default function TrackHubPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbLd([{ name: 'Track', path: '/track' }])}
      />
      <JsonLd
        data={collectionPageLd({
          name: 'Order Tracking by Store',
          description:
            'Track orders from popular online stores and marketplaces in one place.',
          path: '/track',
          count: TRACK_BRANDS.length,
        })}
      />
      <JsonLd
        data={itemListLd({
          path: '/track',
          items: TRACK_BRANDS.map((b) => ({
            name: `${b.name} order tracking`,
            path: `/track/${b.slug}`,
          })),
        })}
      />

      <PageHero
        tag="Order tracking"
        tagIcon={<BoxIcon className="h-3.5 w-3.5 text-orange" />}
        title="Track your order from any"
        titleAccent="store"
        description="Pick your store to track an order, or use any tracking number on our home page. Parceler detects the carrier automatically across 3,200+ couriers."
        className="pb-10 pt-12"
      />

      <Container size="lg" className="pb-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACK_BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/track/${brand.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange/50 hover:shadow-md"
            >
              <span className="relative h-11 w-11 shrink-0">
                <BrandLogo
                  domain={brand.domain}
                  name={brand.name}
                  size={88}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex-1">
                <span className="block font-bold text-navy">
                  {brand.name}
                </span>
                <span className="block text-[13px] text-muted">
                  {brand.name} order tracking
                </span>
              </span>
              <ArrowRightIcon className="h-4 w-4 text-muted transition-colors group-hover:text-orange" />
            </Link>
          ))}
        </div>

        <p className="mt-10 text-center text-[15px] leading-relaxed text-muted">
          Don’t see your store? Any tracking number works on the{' '}
          <Link href="/" className="text-orange hover:underline">
            Parceler home page
          </Link>{' '}
          — or browse the{' '}
          <Link href="/carriers" className="text-orange hover:underline">
            full carrier directory
          </Link>
          .
        </p>
      </Container>
    </main>
  )
}
