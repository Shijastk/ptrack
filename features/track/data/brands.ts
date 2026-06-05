// Brand / marketplace tracking landing pages (/track/[brand]).
//
// These target very high-volume keywords ("track aliexpress order", "temu
// tracking", "shein order tracking") that competitors (17track, Ship24) rank
// for. Each entry carries UNIQUE, hand-written content so the pages are not
// thin/duplicate — that is what makes them indexable and rank-worthy.
//
// `carriers[].slug` should reference a carrier that exists as a real page
// (released to the sitemap); the page only links the ones that resolve.

export interface TrackBrandCarrier {
  name: string
  /** Carrier slug if it has a /carriers/[slug] page; omit for unlinked mention. */
  slug?: string
}

export interface TrackBrandFaq {
  question: string
  answer: string
}

export interface TrackBrand {
  slug: string
  name: string
  /** Domain used for the Brandfetch logo. */
  domain: string
  category: string
  /** One-line value prop shown under the title. */
  tagline: string
  /** SEO meta description. */
  metaDescription: string
  keywords: string[]
  /** Lead paragraph on the page. */
  intro: string
  /** "How <brand> shipping works" paragraphs. */
  shipping: string[]
  /** Carriers the brand commonly ships with. */
  carriers: TrackBrandCarrier[]
  /** Where to find the tracking number. */
  findNumber: string
  faq: TrackBrandFaq[]
}

export const TRACK_BRANDS: readonly TrackBrand[] = [
  {
    slug: 'aliexpress',
    name: 'AliExpress',
    domain: 'aliexpress.com',
    category: 'Marketplace',
    tagline: 'Track your AliExpress order across every carrier in one place.',
    metaDescription:
      'Track your AliExpress order in real time. Enter your AliExpress tracking number to see live status, carrier, and estimated delivery — works with Cainiao, China Post, and 3,200+ couriers.',
    keywords: [
      'aliexpress tracking',
      'track aliexpress order',
      'aliexpress order tracking',
      'aliexpress tracking number',
      'where is my aliexpress order',
    ],
    intro:
      'AliExpress orders are shipped by dozens of different couriers depending on the seller and shipping method you chose at checkout. Paste your AliExpress tracking number below and Parceler detects the right carrier automatically, then shows you live status, the full delivery timeline, and an estimated delivery date — no account needed.',
    shipping: [
      'Most AliExpress orders ship with AliExpress Standard Shipping, which is handled by Cainiao, the logistics arm of Alibaba. Cainiao consolidates packages and hands them off to a local postal or courier service for final delivery, so a single order can pass through two or three carriers before it reaches you.',
      'Cheaper items often ship by China Post or ePacket, which can take 2–6 weeks; premium options like AliExpress Premium Shipping or DHL/FedEx arrive far faster. Because the handoff between the origin courier and your local carrier can break the tracking chain, a universal tracker like Parceler stitches the journey back together.',
    ],
    carriers: [
      { name: 'Cainiao', slug: 'cainiao' },
      { name: 'China Post', slug: 'china-post' },
      { name: 'AliExpress Standard Shipping' },
      { name: 'DHL', slug: 'dhl' },
      { name: 'FedEx', slug: 'fedex' },
      { name: 'Yanwen' },
      { name: '4PX' },
    ],
    findNumber:
      'Open the AliExpress app or website, go to My Orders, select your order, and tap “Track Order”. The tracking number is listed under the logistics details — copy it and paste it above.',
    faq: [
      {
        question: 'How do I track my AliExpress order?',
        answer:
          'Copy the tracking number from My Orders → Track Order in the AliExpress app, paste it into the box above, and Parceler will detect the carrier and show live status and estimated delivery.',
      },
      {
        question: 'Why does my AliExpress tracking number not update?',
        answer:
          'AliExpress packages often switch carriers mid-journey (e.g. from Cainiao to your local post). Updates can pause for several days during customs or the carrier handoff. Parceler follows the package across carriers so you see the latest scan available.',
      },
      {
        question: 'How long does AliExpress shipping take?',
        answer:
          'AliExpress Standard Shipping typically takes 15–30 days, China Post/ePacket 2–6 weeks, and premium options (DHL, FedEx, AliExpress Premium) 5–12 days, depending on your country and customs.',
      },
      {
        question: 'Can I track an AliExpress order without the number?',
        answer:
          'You need the tracking number to follow a specific package. It is shown under Track Order in your AliExpress account once the seller ships the item.',
      },
    ],
  },
  {
    slug: 'temu',
    name: 'Temu',
    domain: 'temu.com',
    category: 'Marketplace',
    tagline: 'Track your Temu order and get real-time delivery updates.',
    metaDescription:
      'Track your Temu order in real time. Enter your Temu tracking number for live status, carrier detection, and estimated delivery across USPS, FedEx, and 3,200+ couriers.',
    keywords: [
      'temu tracking',
      'track temu order',
      'temu order tracking',
      'temu tracking number',
      'where is my temu order',
    ],
    intro:
      'Temu ships orders worldwide through a mix of regional postal services and express couriers, and the carrier often changes once your package reaches your country. Paste your Temu tracking number below — Parceler detects the carrier automatically and shows live status, the delivery timeline, and an estimated arrival date.',
    shipping: [
      'Temu consolidates orders in regional warehouses and ships them via partners such as USPS, FedEx, and local last-mile couriers in the destination country. Standard shipping usually arrives in 6–20 days; Temu’s express option is faster.',
      'Because Temu hands packages to a local carrier for final delivery, the original tracking number may stop updating once it’s in your country. Parceler maps the number to the right local carrier so you keep seeing real scans through to delivery.',
    ],
    carriers: [
      { name: 'USPS', slug: 'usps' },
      { name: 'FedEx', slug: 'fedex' },
      { name: 'UPS', slug: 'ups' },
      { name: 'Cainiao', slug: 'cainiao' },
      { name: 'Royal Mail', slug: 'royal-mail' },
    ],
    findNumber:
      'In the Temu app, go to “Your orders”, open the order, and tap “Track”. Copy the tracking number shown in the shipping details and paste it above.',
    faq: [
      {
        question: 'How do I track my Temu order?',
        answer:
          'Open Your orders in the Temu app, tap Track on the order, copy the tracking number, and paste it into the box above. Parceler detects the carrier and shows live status and estimated delivery.',
      },
      {
        question: 'How long does Temu take to deliver?',
        answer:
          'Temu standard shipping typically arrives in 6–20 days depending on your country; the express option is faster. You can see a live estimate for your specific package by tracking it above.',
      },
      {
        question: 'Why is my Temu package not moving?',
        answer:
          'Tracking often pauses during international transit, customs clearance, or the handoff to your local carrier. Parceler shows the latest scan and switches to the local carrier automatically when delivery begins.',
      },
      {
        question: 'Which carriers does Temu use?',
        answer:
          'Temu uses regional postal and express partners such as USPS, FedEx, UPS, and local last-mile couriers, depending on your country and the shipping option chosen.',
      },
    ],
  },
  {
    slug: 'shein',
    name: 'SHEIN',
    domain: 'shein.com',
    category: 'Marketplace',
    tagline: 'Track your SHEIN order from warehouse to your door.',
    metaDescription:
      'Track your SHEIN order in real time. Enter your SHEIN tracking number for live status, carrier, and estimated delivery across 3,200+ couriers worldwide.',
    keywords: [
      'shein tracking',
      'track shein order',
      'shein order tracking',
      'shein tracking number',
      'where is my shein order',
    ],
    intro:
      'SHEIN ships fashion orders globally from regional warehouses, using express couriers and local postal services for the final leg. Paste your SHEIN tracking number below and Parceler will identify the carrier and show live status, the full timeline, and an estimated delivery date.',
    shipping: [
      'SHEIN typically uses express partners and consolidated air freight from its warehouses, then hands packages to a local carrier (for example USPS, Royal Mail, or a regional courier) for delivery. Standard shipping usually takes 7–15 days; express is faster.',
      'The tracking number can switch from SHEIN’s line-haul partner to your local carrier mid-journey, which is when many people lose visibility. Parceler keeps following the package across that handoff so the status stays accurate.',
    ],
    carriers: [
      { name: 'USPS', slug: 'usps' },
      { name: 'Royal Mail', slug: 'royal-mail' },
      { name: 'FedEx', slug: 'fedex' },
      { name: 'Aramex', slug: 'aramex' },
      { name: 'SHEIN Logistics' },
    ],
    findNumber:
      'In the SHEIN app, go to Me → My Orders, open the shipped order, and tap “Track”. Copy the tracking number from the logistics details and paste it above.',
    faq: [
      {
        question: 'How do I track my SHEIN order?',
        answer:
          'Go to Me → My Orders in the SHEIN app, open the order, tap Track, and copy the tracking number. Paste it above and Parceler will show live status and estimated delivery.',
      },
      {
        question: 'How long does SHEIN shipping take?',
        answer:
          'SHEIN standard shipping typically takes 7–15 days and express is faster, depending on your country and customs. Track your number above for a live estimate.',
      },
      {
        question: 'Why has my SHEIN tracking stopped updating?',
        answer:
          'Updates often pause during international transit or when the package transfers to your local carrier. Parceler detects the local carrier and resumes showing scans automatically.',
      },
      {
        question: 'Which carriers does SHEIN use?',
        answer:
          'SHEIN uses a mix of express and postal partners — commonly USPS, Royal Mail, FedEx, Aramex, and regional last-mile couriers depending on your location.',
      },
    ],
  },
  {
    slug: 'amazon',
    name: 'Amazon',
    domain: 'amazon.com',
    category: 'Marketplace',
    tagline: 'Track your Amazon order, including third-party seller shipments.',
    metaDescription:
      'Track your Amazon order in real time. Enter your Amazon tracking number for live status and estimated delivery — works with Amazon Logistics, UPS, USPS, FedEx and more.',
    keywords: [
      'amazon tracking',
      'track amazon order',
      'amazon order tracking',
      'amazon package tracking',
      'amazon logistics tracking',
    ],
    intro:
      'Amazon delivers with its own Amazon Logistics network as well as carriers like UPS, USPS, and FedEx — and third-party Marketplace sellers may use any courier worldwide. Paste your Amazon tracking number below and Parceler detects the carrier and shows live status and estimated delivery.',
    shipping: [
      'Amazon’s own deliveries use Amazon Logistics (tracking IDs usually starting with TBA), while other orders ship via UPS, USPS, FedEx, or regional carriers. Third-party seller items can ship with virtually any courier, which is where a universal tracker helps.',
      'If your Amazon order shipped from an international Marketplace seller, the tracking number may belong to a foreign postal service. Parceler recognises 3,200+ carrier formats, so it can follow those shipments too.',
    ],
    carriers: [
      { name: 'Amazon Logistics' },
      { name: 'UPS', slug: 'ups' },
      { name: 'USPS', slug: 'usps' },
      { name: 'FedEx', slug: 'fedex' },
      { name: 'Royal Mail', slug: 'royal-mail' },
    ],
    findNumber:
      'Go to Your Orders on Amazon, select the order, and choose “Track package”. The carrier and tracking number appear in the tracking details — copy the number and paste it above.',
    faq: [
      {
        question: 'How do I track my Amazon order?',
        answer:
          'Open Your Orders on Amazon, choose Track package, and copy the tracking number. Paste it above and Parceler will detect the carrier and show live status and estimated delivery.',
      },
      {
        question: 'What is Amazon Logistics tracking?',
        answer:
          'Amazon Logistics is Amazon’s own delivery network; its tracking numbers usually start with “TBA”. You can track these and carrier-shipped orders together with Parceler.',
      },
      {
        question: 'How do I track an Amazon order from a third-party seller?',
        answer:
          'Marketplace sellers may ship with any courier worldwide. Paste the tracking number above — Parceler recognises 3,200+ carrier formats and will detect the right one.',
      },
      {
        question: 'Why does my Amazon package have no tracking updates?',
        answer:
          'Updates can lag during transit or customs, especially for international Marketplace orders. Parceler shows the most recent scan and refreshes as new events arrive.',
      },
    ],
  },
  {
    slug: 'shopee',
    name: 'Shopee',
    domain: 'shopee.com',
    category: 'Marketplace',
    tagline: 'Track your Shopee order across local and cross-border carriers.',
    metaDescription:
      'Track your Shopee order in real time. Enter your Shopee tracking number for live status, carrier, and estimated delivery across 3,200+ couriers.',
    keywords: [
      'shopee tracking',
      'track shopee order',
      'shopee order tracking',
      'shopee tracking number',
      'spx express tracking',
    ],
    intro:
      'Shopee orders ship through Shopee Express (SPX) and a range of local and cross-border partners across Southeast Asia and beyond. Paste your Shopee tracking number below and Parceler will detect the carrier and show live status and estimated delivery.',
    shipping: [
      'Many Shopee parcels move on Shopee Express (SPX), Shopee’s in-house logistics, while others use local couriers or cross-border partners for international orders. Domestic delivery is often 2–5 days; cross-border orders take longer through customs.',
      'When an order crosses borders the tracking can move from a cross-border line-haul to a local carrier. Parceler follows that handoff so you keep seeing accurate status.',
    ],
    carriers: [
      { name: 'Shopee Express (SPX)' },
      { name: 'J&T Express' },
      { name: 'Ninja Van' },
      { name: 'SF Express', slug: 'sf-express' },
      { name: 'Cainiao', slug: 'cainiao' },
    ],
    findNumber:
      'In the Shopee app, go to Me → My Purchases, open the order, and tap the shipment to view tracking. Copy the tracking number and paste it above.',
    faq: [
      {
        question: 'How do I track my Shopee order?',
        answer:
          'Open Me → My Purchases in the Shopee app, open the order, and view the shipment tracking. Copy the tracking number and paste it above for live status and estimated delivery.',
      },
      {
        question: 'What is SPX / Shopee Express tracking?',
        answer:
          'Shopee Express (SPX) is Shopee’s own delivery service. Paste your SPX tracking number above and Parceler will follow it through to delivery.',
      },
      {
        question: 'How long does Shopee delivery take?',
        answer:
          'Domestic Shopee orders typically arrive in 2–5 days; cross-border orders take longer due to customs. Track your number above for a live estimate.',
      },
      {
        question: 'Which carriers does Shopee use?',
        answer:
          'Shopee uses Shopee Express (SPX) plus partners such as J&T Express, Ninja Van, SF Express, and local couriers depending on your country.',
      },
    ],
  },
  {
    slug: 'ebay',
    name: 'eBay',
    domain: 'ebay.com',
    category: 'Marketplace',
    tagline: 'Track your eBay purchase from any seller, any carrier.',
    metaDescription:
      'Track your eBay order in real time. Enter your eBay tracking number for live status and estimated delivery — works with USPS, UPS, FedEx, Royal Mail and 3,200+ couriers.',
    keywords: [
      'ebay tracking',
      'track ebay order',
      'ebay order tracking',
      'ebay package tracking',
      'where is my ebay item',
    ],
    intro:
      'eBay items are shipped directly by individual sellers, so they can arrive via almost any courier in the world. Paste your eBay tracking number below and Parceler detects the carrier automatically and shows live status and estimated delivery.',
    shipping: [
      'Domestic eBay orders in the US usually ship via USPS, UPS, or FedEx, while international items can use any national postal service or express courier. eBay’s Global Shipping Program routes some international orders through a hub before handing off to a local carrier.',
      'Because every seller chooses their own courier, a universal tracker is the easiest way to follow eBay purchases. Parceler recognises 3,200+ carrier formats and identifies the right one from the number.',
    ],
    carriers: [
      { name: 'USPS', slug: 'usps' },
      { name: 'UPS', slug: 'ups' },
      { name: 'FedEx', slug: 'fedex' },
      { name: 'Royal Mail', slug: 'royal-mail' },
      { name: 'DHL', slug: 'dhl' },
    ],
    findNumber:
      'Go to Purchase history on eBay, open the order, and look for the tracking number under the shipment status. Copy it and paste it above.',
    faq: [
      {
        question: 'How do I track my eBay order?',
        answer:
          'Open Purchase history on eBay, select the order, and copy the tracking number shown with the shipment. Paste it above and Parceler will detect the carrier and show live status.',
      },
      {
        question: 'What is the eBay Global Shipping Program?',
        answer:
          'It routes some international orders through a shipping hub that re-labels the package for a local carrier. Parceler can follow the package across that handoff using the tracking number.',
      },
      {
        question: 'Why is there no tracking on my eBay item?',
        answer:
          'Some sellers ship without tracking, or tracking is added after dispatch. If you have a number, paste it above; otherwise contact the seller through eBay.',
      },
      {
        question: 'Which carriers do eBay sellers use?',
        answer:
          'Any courier worldwide — commonly USPS, UPS, FedEx, Royal Mail, and DHL, plus national postal services for international items.',
      },
    ],
  },
]

export const TRACK_BRAND_BY_SLUG: ReadonlyMap<string, TrackBrand> = new Map(
  TRACK_BRANDS.map((b) => [b.slug, b]),
)

export const TRACK_BRAND_SLUGS: readonly string[] = TRACK_BRANDS.map(
  (b) => b.slug,
)
