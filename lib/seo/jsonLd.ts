import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/constants'

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: SITE_DESCRIPTION,
}

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: ['parceler.com', 'Parceler parcel tracking'],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  // Sitelinks search box: lets Google surface a tracking-number search field
  // straight in the results, pointed at the legacy tracking redirect route.
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/tracking?number={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

// Describes the free web tracker as a software application so it can qualify
// for app/rich results on "best parcel tracking app" style queries. Kept free
// of fabricated ratings or an App Store URL (the iOS app is not yet live).
export const softwareApplicationLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  applicationCategory: 'UtilitiesApplication',
  applicationSubCategory: 'Package & Parcel Tracking',
  operatingSystem: 'Web, iOS',
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  featureList: [
    'Track parcels across 3,200+ carriers worldwide',
    'Real-time shipment status and full delivery timeline',
    'Automatic carrier detection from the tracking number',
    'Unified timeline that stitches together carrier handoffs',
    'No account or sign-up required to track a package',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
}

export function webPageLd(input: {
  name: string
  description: string
  path: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage'
}) {
  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  }
}

export function breadcrumbLd(items: Array<{ name: string; path?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: `${SITE_URL}${item.path}` } : {}),
    })),
  }
}

export function collectionPageLd(input: {
  name: string
  description: string
  path: string
  count: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    isPartOf: SITE_URL,
    about: SITE_NAME,
    numberOfItems: input.count,
  }
}

export function faqPageLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function itemListLd(input: {
  path: string
  items: Array<{ name: string; path: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    url: `${SITE_URL}${input.path}`,
    itemListElement: input.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}${item.path}`,
    })),
  }
}
