import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/lib/constants'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  image?: string
  keywords?: string[]
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  keywords = [],
}: PageMetadataInput): Metadata {
  const images = image
    ? [{ url: image, alt: title }]
    : [{ url: '/logo.png', alt: SITE_NAME }]

  return {
    metadataBase: new URL(SITE_URL),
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
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((item) => item.url),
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
  }
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}
