// data/carrierTracking.ts
export interface CarrierTracking {
  id: string;
  name: string;
  logo: React.ReactNode;
  background: string;
  description: string;
  url: string;
}

const CarrierLogoSvg = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 48 36"
    xmlns="http://www.w3.org/2000/svg"
    className="h-9 w-9"
  >
    {children}
  </svg>
)

export const carrierTrackingData: CarrierTracking[] = [
  {
    id: 'fedex-tracking',
    name: 'FedEx Package Tracking',
    logo: (
      <CarrierLogoSvg>
        <text x={2} y={28} fontFamily="Arial" fontWeight={900} fontSize={22} fill="#4D148C">Fe</text>
        <text x={24} y={28} fontFamily="Arial" fontWeight={900} fontSize={22} fill="#FF6600">dEx</text>
      </CarrierLogoSvg>
    ),
    background: 'transparent',
    description: 'FedEx is a global logistics leader delivering millions of packages daily across 220+ countries. Track FedEx Express, Ground, Freight and Home Delivery shipments in real-time with full checkpoint history.',
    url: '#',
  },
  {
    id: 'ups-tracking',
    name: 'UPS Package Tracking',
    logo: (
      <CarrierLogoSvg>
        <rect width={48} height={36} rx={6} fill="#351C15" />
      </CarrierLogoSvg>
    ),
    background: '#351C15',
    description: 'UPS (United Parcel Service) is a global logistics powerhouse. Track UPS Ground, 2nd Day Air, Next Day Air and international shipments from pickup to final delivery with precise location updates.',
    url: '#',
  },
  {
    id: 'dhl-tracking',
    name: 'DHL Express Tracking',
    logo: (
      <CarrierLogoSvg>
        <rect width={48} height={36} rx={6} fill="#FFCC00" />
      </CarrierLogoSvg>
    ),
    background: '#FFCC00',
    description: 'DHL is one of the world\'s most established logistics providers operating in 220+ countries. Track DHL Express, eCommerce, and Parcel shipments with comprehensive milestone-by-milestone updates.',
    url: '#',
  },
  {
    id: 'bluedart-tracking',
    name: 'Bluedart Tracking',
    logo: (
      <CarrierLogoSvg>
        <rect width={48} height={36} rx={6} fill="#003087" />
      </CarrierLogoSvg>
    ),
    background: '#003087',
    description: 'Bluedart is India\'s premier express logistics company and a DHL partner, serving 35,000+ locations. Track Bluedart Air Express, Ground Express and Surface shipments with real-time delivery updates.',
    url: '#',
  },
  {
    id: 'delhivery-tracking',
    name: 'Delhivery Tracking',
    logo: (
      <CarrierLogoSvg>
        <rect width={48} height={36} rx={6} fill="#D2192B" />
      </CarrierLogoSvg>
    ),
    background: '#D2192B',
    description: 'Delhivery is India\'s largest fully integrated logistics provider serving 18,000+ pin codes. Track Delhivery surface, express and reverse logistics shipments with accurate ETAs and checkpoint updates.',
    url: '#',
  },
  {
    id: 'royal-mail-tracking',
    name: 'Royal Mail Tracking',
    logo: (
      <CarrierLogoSvg>
        <rect width={48} height={36} rx={6} fill="#E60026" />
      </CarrierLogoSvg>
    ),
    background: '#E60026',
    description: 'Royal Mail is the UK\'s national postal service delivering to every address in the country. Track Royal Mail Tracked 24, Tracked 48, Special Delivery, and international parcels seamlessly through Parceler.',
    url: '#',
  },
]
