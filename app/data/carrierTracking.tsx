// data/carrierTracking.tsx
import { BrandLogo } from './brandLogo'

export interface CarrierTracking {
  id: string;
  name: string;
  domain: string;
  logo: React.ReactNode;
  background: string;
  description: string;
  url: string;
}

function makeRow(
  id: string,
  name: string,
  domain: string,
  background: string,
  description: string,
): CarrierTracking {
  return {
    id,
    name,
    domain,
    background,
    description,
    url: '#',
    logo: <BrandLogo domain={domain} name={name} />,
  }
}

export const carrierTrackingData: CarrierTracking[] = [
  makeRow(
    'fedex-tracking',
    'FedEx Package Tracking',
    'fedex.com',
    'transparent',
    'FedEx is a global logistics leader delivering millions of packages daily across 220+ countries. Track FedEx Express, Ground, Freight and Home Delivery shipments in real-time with full checkpoint history.',
  ),
  makeRow(
    'ups-tracking',
    'UPS Package Tracking',
    'ups.com',
    '#351C15',
    'UPS (United Parcel Service) is a global logistics powerhouse. Track UPS Ground, 2nd Day Air, Next Day Air and international shipments from pickup to final delivery with precise location updates.',
  ),
  makeRow(
    'dhl-tracking',
    'DHL Express Tracking',
    'dhl.com',
    '#FFCC00',
    "DHL is one of the world's most established logistics providers operating in 220+ countries. Track DHL Express, eCommerce, and Parcel shipments with comprehensive milestone-by-milestone updates.",
  ),
  makeRow(
    'bluedart-tracking',
    'Bluedart Tracking',
    'bluedart.com',
    '#003087',
    "Bluedart is India's premier express logistics company and a DHL partner, serving 35,000+ locations. Track Bluedart Air Express, Ground Express and Surface shipments with real-time delivery updates.",
  ),
  makeRow(
    'delhivery-tracking',
    'Delhivery Tracking',
    'delhivery.com',
    '#D2192B',
    "Delhivery is India's largest fully integrated logistics provider serving 18,000+ pin codes. Track Delhivery surface, express and reverse logistics shipments with accurate ETAs and checkpoint updates.",
  ),
  makeRow(
    'royal-mail-tracking',
    'Royal Mail Tracking',
    'royalmail.com',
    '#E60026',
    "Royal Mail is the UK's national postal service delivering to every address in the country. Track Royal Mail Tracked 24, Tracked 48, Special Delivery, and international parcels seamlessly through Parceler.",
  ),
]
