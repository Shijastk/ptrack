// data/carriers.ts
export interface Carrier {
  id: string;
  name: string;
  logo: React.ReactNode;
  category: 'express' | 'postal' | 'regional';
  country?: string;
}

export const popularCarriers: Carrier[] = [
  {
    id: 'fedex',
    name: 'FedEx',
    category: 'express',
    logo: (
      <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width={120} height={40} fill="white" />
        <text x={4} y={30} fontFamily="Arial" fontWeight={900} fontSize={30} fill="#4D148C">Fe</text>
        <text x={42} y={30} fontFamily="Arial" fontWeight={900} fontSize={30} fill="#FF6600">dEx</text>
      </svg>
    ),
  },
  {
    id: 'ups',
    name: 'UPS',
    category: 'express',
    logo: (
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <rect width={60} height={60} rx={8} fill="#351C15" />
        <text x="50%" y={42} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={22} fill="#FFB500">UPS</text>
      </svg>
    ),
  },
  {
    id: 'dhl',
    name: 'DHL Express',
    category: 'express',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#FFCC00" />
        <text x="50%" y={26} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={22} fill="#D40511">DHL</text>
      </svg>
    ),
  },
  {
    id: 'usps',
    name: 'USPS',
    category: 'postal',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#333366" />
        <text x="50%" y={26} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={19} fill="white">USPS</text>
      </svg>
    ),
  },
  {
    id: 'bluedart',
    name: 'Bluedart',
    category: 'regional',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#003087" />
        <text x="50%" y={25} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={13} fill="white">BLUEDART</text>
      </svg>
    ),
  },
  {
    id: 'delhivery',
    name: 'Delhivery',
    category: 'regional',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#D2192B" />
        <text x="50%" y={25} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={11} fill="white">DELHIVERY</text>
      </svg>
    ),
  },
  {
    id: 'dtdc',
    name: 'DTDC',
    category: 'regional',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#F78F1E" />
        <text x="50%" y={26} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={20} fill="white">DTDC</text>
      </svg>
    ),
  },
  {
    id: 'royal-mail',
    name: 'Royal Mail',
    category: 'postal',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#E60026" />
        <text x="50%" y={15} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">ROYAL</text>
        <text x="50%" y={28} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">MAIL</text>
      </svg>
    ),
  },
  {
    id: 'aramex',
    name: 'Aramex',
    category: 'express',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#E31E24" />
        <text x="50%" y={25} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={14} fill="white">ARAMEX</text>
      </svg>
    ),
  },
  {
    id: 'australia-post',
    name: 'Australia Post',
    category: 'postal',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#F36F21" />
        <text x="50%" y={15} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">AUSTRALIA</text>
        <text x="50%" y={28} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">POST</text>
      </svg>
    ),
  },
  {
    id: 'japan-post',
    name: 'Japan Post',
    category: 'postal',
    logo: (
      <svg viewBox="0 0 100 36" xmlns="http://www.w3.org/2000/svg">
        <rect width={100} height={36} rx={4} fill="#E60012" />
        <text x="50%" y={15} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">JAPAN</text>
        <text x="50%" y={28} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={9} fill="white">POST</text>
      </svg>
    ),
  },
]

export const carrierCategories = {
  express: 'Express Couriers',
  postal: 'Postal Services',
  regional: 'Regional Carriers',
}

export const allCarriers: Carrier[] = [
  ...popularCarriers,
  { id: 'canada-post', name: 'Canada Post', category: 'postal', logo: null },
  { id: 'china-post', name: 'China Post', category: 'postal', logo: null },
  { id: 'india-post', name: 'India Post', category: 'postal', logo: null },
  { id: 'ekart', name: 'Ekart', category: 'regional', logo: null },
  { id: 'xpressbees', name: 'XpressBees', category: 'regional', logo: null },
  { id: 'shadowfax', name: 'Shadowfax', category: 'regional', logo: null },
  { id: 'ontrac', name: 'OnTrac', category: 'regional', logo: null },
  { id: 'lasership', name: 'LaserShip', category: 'regional', logo: null },
]
