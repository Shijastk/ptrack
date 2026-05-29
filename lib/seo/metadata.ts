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
    'parcel tracking',
    'package tracking',
    'track parcel',
    'shipment tracking',
    'courier tracking',
    'delivery tracking',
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
