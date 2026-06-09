import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import type { CarrierFAQItem } from '@/app/carriers/[id]/CarrierFAQ'

export function buildFAQ(carrier: DirectoryCarrier): CarrierFAQItem[] {
  const isPostal = carrier.category === 'postal'
  const isExpress = carrier.category === 'express'

  
  const deliveryWindow = isExpress
    ? '1–5 business days for express services and 3–10 business days for ground or international shipments'
    : isPostal
      ? '3–10 business days domestically and 10–30 business days for international mail, depending on customs and destination country'
      : '2–7 business days within their primary service area, with longer windows for cross-border deliveries'

  const formatHint = isExpress
    ? `${carrier.name} typically uses 10–15 character alphanumeric tracking numbers, often prefixed with a service code.`
    : isPostal
      ? `${carrier.name} uses standard 13-character UPU codes (two letters, nine digits, two-letter country code) for international mail, plus shorter domestic formats.`
      : `${carrier.name} uses a mix of numeric and alphanumeric tracking IDs, typically 10–16 characters long, sometimes including a barcode prefix.`

  const internationalAnswer = isPostal
    ? `Yes. ${carrier.name} hands international shipments off to a partner postal service in the destination country, and Parceler stitches both legs together so you see the full origin-to-doorstep journey in one timeline.`
    : isExpress
      ? `Yes. ${carrier.name} ships to most countries directly. Parceler shows clearance, customs, and last-mile events in one place — no need to switch tracking sites at the border.`
      : `Internationally-bound parcels are usually handed off to a partner carrier in the destination country. Parceler automatically detects the handoff and continues tracking on the receiving carrier.`

  return [
    {
      id: 'delivery-time',
      question: `How long does ${carrier.name} take to deliver a parcel?`,
      answer: `${carrier.name} typically takes ${deliveryWindow}. Actual delivery times depend on the service level selected at checkout, the origin and destination, customs clearance for international shipments, and operational factors like weather or peak-season volume in ${carrier.region}.`,
    },
    {
      id: 'status-meanings',
      question: `What do "in transit" and "out for delivery" mean on ${carrier.name} tracking?`,
      answer: `"In transit" means your parcel has been picked up and is moving through ${carrier.name}'s network — it may be at a sorting facility, on a vehicle between hubs, or undergoing customs review. "Out for delivery" means it has reached the final delivery branch and is on the courier's vehicle for delivery to your address today. Parceler shows the exact timestamp and location of each status change so you always know where your package actually is.`,
    },
    {
      id: 'no-update',
      question: `Why has my ${carrier.name} tracking not updated for several days?`,
      answer: `Tracking gaps of 2–5 days are normal during long-haul transit, customs clearance, or when a parcel moves between ${carrier.name} and a partner carrier. Updates are recorded when the parcel is physically scanned at a facility — so a parcel can be moving steadily without producing new events. If there is no update for more than 7 business days, contact ${carrier.name} customer service with your tracking number.`,
    },
    {
      id: 'format',
      question: `What is the tracking number format for ${carrier.name}?`,
      answer: `${formatHint} Parceler auto-detects ${carrier.name} numbers, so you can paste any format you find on your shipping confirmation email, invoice, or order page — there is no need to know the exact pattern in advance.`,
    },
    {
      id: 'international',
      question: `Can I track ${carrier.name} parcels internationally with Parceler?`,
      answer: internationalAnswer,
    },
  ]
}
