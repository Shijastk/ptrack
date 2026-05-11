// data/featurePageRows.ts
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
    title: 'All Carriers, One Dashboard',
    description:
      "Stop juggling multiple courier websites. Track FedEx, UPS, DHL, USPS, Bluedart, Delhivery, and 3,200+ other carriers from a single clean interface. Whether it's a local delivery or an international shipment, Parceler brings every update to one place.",
    bullets: [
      '3,200+ carriers worldwide',
      'Express, postal, and regional couriers',
      'Real-time status from every carrier',
    ],
    placeholderCaption: 'Multi-carrier dashboard',
    image:"https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjlmZjZkMDM5NWE0ODE5MWFhMjYzM2QwOTdlMWEwMzc6ZmlsZV8wMDAwMDAwMDliNzg3MjA4YTM5NmY3YzlmYmU0YmZlNiIsInRzIjoiMjA1ODIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjJhMTYyZjdmYTcwN2YwYmIzZDg3M2Q0ZjQyODY0ZmEyZmZlNTAyMGFiYmJmZDcwY2MxZGRiMWRiOTkwMjczMjAiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJmbiI6bnVsbCwiY2QiOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0="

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
    image:"https://lh3.googleusercontent.com/aida-public/AB6AXuAvEvgZWopvfhRGITk7fitNV22CDg4sJ8HZTtPkANl1mCN6pW0Emld4ORkdxWr_yYHeNtUWmiyRUfXJrUuxSvXqyCmXQPtmV98Oknhp6t9Q2PE4-g0PYSmG_m4yQxJz_dNSO5LvspNwHiJDHm6jmn8c-PxTT3HqrWVZxWWW6sTl3CjUsqDt0gRWMThgfSRp1KuerqSqWwe2ihAAlDvwJn0lMjlptVP0zy0MeTUwSXcpgIj930On_Qti7qVASBHeB5y_3WgerUUjyaM"

  },
  {
    id: 'feat-timeline',
    tag: 'Complete Visibility',
    title: 'Full Delivery Timeline',
    description:
      'See every checkpoint your parcel passed through — from origin pickup to final delivery — with dates, times, and locations on a clean, chronological timeline. Understand exactly where your package is and when it will arrive.',
    bullets: [
      'Chronological event history',
      'Location details at each checkpoint',
      'Estimated delivery date',
    ],
    placeholderCaption: 'Delivery timeline',
    image:"https://lh3.googleusercontent.com/aida-public/AB6AXuBU2tJQvXlc3KbCGvvNSjf3lOwcQreu5zkeRK-LBpqev-1TrKqvl5YGj-1UUDtFg5d0Vf63tOPJnwOTyBeCGSQhm62w0f78belRyKJnDC-z4Fos7kUxUpan_U0b8Guiq3ALXpE9qtoArzdTGuvFN0bLFz-2H2Y278kW2AEff2xLyb96YgqA-0HgD4KyL2rQLIwIUOu32NR07phLvOHtaDqYcCaUqBsy6iH_IYoFfVdjPqVZs17f5cgzRjS4XJ6JVk5dprE6IgDG0oU"

  }
]
