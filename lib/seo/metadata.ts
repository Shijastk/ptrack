import type { Metadata } from 'next'
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/constants'

// Applied to every page through the root layout. Per-page metadata is merged on
// top of this by Next, so child pages only set what differs.
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s · Parceler' },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    // Core intent
    'parcel tracking',
    'package tracking',
    'track parcel',
    'track package',
    'track my package',
    'shipment tracking',
    'courier tracking',
    'delivery tracking',
    'order tracking',
    'where is my package',
    'tracking number lookup',
    'track package by tracking number',
    // App / category intent ("best ... app")
    'parcel tracking app',
    'package tracker app',
    'best parcel tracking app',
    'best package tracking app',
    'carrier tracking app',
    'all carrier tracking',
    'multi carrier tracking',
    'universal package tracking',
    'all-in-one parcel tracking',
    'free package tracking',
    'real-time parcel tracking',
    'international parcel tracking',
    'global package tracking',
    // Carrier brand intent
    'FedEx tracking',
    'UPS tracking',
    'DHL tracking',
    'USPS tracking',
    'Royal Mail tracking',
    'Aramex tracking',
    'India Post tracking',
    'Delhivery tracking',
    'Bluedart tracking',
    'DTDC tracking',
    'Canada Post tracking',
    'Australia Post tracking',
    'China Post tracking',
    'Japan Post tracking',
    'Deutsche Post tracking',
    'La Poste tracking',
    'Correos tracking',
    'PostNL tracking',
    'DPD tracking',
    'GLS tracking',
    'TNT tracking',
    'Yamato tracking',
    'SF Express tracking',
    'Cainiao tracking',
    'J&T Express tracking',
    'Korea Post tracking',
    'SingPost tracking',
    'Purolator tracking',
    // Marketplace intent
    'Amazon order tracking',
    'AliExpress tracking',
    'Temu tracking',
    'SHEIN tracking',
    'Shopee tracking',
    // Shipping tools intent
    'shipping calculator',
    'shipping cost calculator',
    'dimensional weight calculator',
    'customs duty calculator',
    'import tax calculator',
    'hs code lookup',
    'tariff code lookup',
    'transit time estimator',
    'shipping time calculator',
    'tracking number checker',
    'identify carrier from tracking number',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    locale: 'en_US',
    images: [{ url: '/logo.png', alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  image?: string
  keywords?: string[]
  /**
   * Soft-hide the page from search engines. The route stays reachable by URL so
   * it can still be reviewed, but `noindex,nofollow` is set so it won't surface
   * in search results.
   */
  noIndex?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  keywords = [],
  noIndex = false,
}: PageMetadataInput): Metadata {
  const images = image
    ? [{ url: image, alt: title }]
    : [{ url: '/logo.png', alt: SITE_NAME }]

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      locale: 'en_US',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((item) => item.url),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
          },
        }
      : {}),
  }
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}
