export interface FeaturePageRow {
  id: string
  tag: string
  title: string
  image:string
  description: string
  bullets: string[]
  placeholderCaption: string
}

export const featurePageRows: FeaturePageRow[] = [
  {
    id: 'feat-carriers',
    tag: 'Universal Tracking',
    title: 'All Carriers, One App',
    description:
      "Stop juggling multiple courier websites. Paste any tracking number and follow FedEx, UPS, DHL, USPS, Bluedart, Delhivery, and 3,200+ other carriers right inside Parceler. Whether it's a local delivery or an international shipment, every update lands in one place.",
    bullets: [
      '3,200+ carriers worldwide',
      'Express, postal, and regional couriers',
      'Real-time status from every carrier',
    ],
    placeholderCaption: 'Tracking screen',
    image:"/allinone.png"

  },
  {
    id: 'feat-notifications',
    tag: 'Never Miss a Delivery',
    title: 'Instant Push Notifications',
    description:
      'Get alerted the moment something happens — your package ships, arrives at a hub, goes out for delivery, or lands on your doorstep. Customise which updates matter to you and stay informed without checking manually.',
    bullets: [
      'Shipped, in-transit, and delivered alerts',
      'Exception & delay warnings',
      'Customisable notification preferences',
    ],
    placeholderCaption: 'Push notifications',
    image:"/notify.png"

  },
  {
    id: 'feat-timeline',
    tag: 'Smart Carrier Detection',
    title: 'Auto-Identify Any Courier',
    description:
      'Paste any tracking number and Parceler instantly recognises the carrier — FedEx, UPS, DHL, USPS, and thousands more. No more guessing which courier site to open or copying numbers into multiple portals.',
    bullets: [
      'Automatic carrier recognition from the tracking number',
      'Works across express, postal, and regional couriers',
      'One paste — every supported carrier covered',
    ],
    placeholderCaption: 'Supported carriers',
    image:"https://lh3.googleusercontent.com/aida-public/AB6AXuBU2tJQvXlc3KbCGvvNSjf3lOwcQreu5zkeRK-LBpqev-1TrKqvl5YGj-1UUDtFg5d0Vf63tOPJnwOTyBeCGSQhm62w0f78belRyKJnDC-z4Fos7kUxUpan_U0b8Guiq3ALXpE9qtoArzdTGuvFN0bLFz-2H2Y278kW2AEff2xLyb96YgqA-0HgD4KyL2rQLIwIUOu32NR07phLvOHtaDqYcCaUqBsy6iH_IYoFfVdjPqVZs17f5cgzRjS4XJ6JVk5dprE6IgDG0oU"

  }
]
