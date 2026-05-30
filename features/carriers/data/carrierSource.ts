// carrierSource.ts — Single source of truth for the carrier directory.
// Merges the 9,200-row carriers.json (17track) with the 114 curated overlay entries.

import carriersJson from '@/carriers.json'
import { RELEASED_CARRIER_SLUGS } from './carrierContent/sitemapReleases'

export type CarrierCategory = 'express' | 'postal' | 'regional'

export interface DirectoryCarrier {
  id: string
  name: string
  country: string
  region: string
  category: CarrierCategory
  popular: boolean
  domain?: string
  color?: string
  accent?: string
  description?: string
  logoUrl?: string
  website?: string
  tel?: string
  numericId?: string
}

export const CURATED_OVERLAY: DirectoryCarrier[] = [
  // ── Global Express ──
  { id: 'fedex', name: 'FedEx', domain: 'fedex.com', country: 'United States', region: 'North America', category: 'express', popular: true, color: '#4D148C', accent: '#FF6600', description: 'Global logistics leader delivering to 220+ countries with Express, Ground, and Freight services.' },
  { id: 'ups', name: 'UPS', domain: 'ups.com', country: 'United States', region: 'North America', category: 'express', popular: true, color: '#351C15', accent: '#FFB500', description: "United Parcel Service — one of the world's largest package delivery companies." },
  { id: 'dhl', name: 'DHL Express', domain: 'dhl.com', country: 'Germany', region: 'Europe', category: 'express', popular: true, color: '#D40511', accent: '#FFCC00', description: 'International express shipping and logistics in 220+ countries and territories.' },
  { id: 'tnt', name: 'TNT Express', domain: 'tnt.com', country: 'Netherlands', region: 'Europe', category: 'express', popular: false, color: '#FF6600', accent: '#fff', description: 'Express delivery services across Europe and worldwide, now part of FedEx.' },
  { id: 'aramex', name: 'Aramex', domain: 'aramex.com', country: 'UAE', region: 'Middle East & Africa', category: 'express', popular: true, color: '#E31E24', accent: '#fff', description: 'Global logistics and transportation solutions provider based in the Middle East.' },
  { id: 'sf-express', name: 'SF Express', domain: 'sf-express.com', country: 'China', region: 'Asia', category: 'express', popular: true, color: '#000', accent: '#E60012', description: "China's largest express delivery company with extensive domestic and international network." },

  // ── Postal Services ──
  { id: 'usps', name: 'USPS', domain: 'usps.com', country: 'United States', region: 'North America', category: 'postal', popular: true, color: '#333366', accent: '#fff', description: 'United States Postal Service — delivering to every address in the nation.' },
  { id: 'royal-mail', name: 'Royal Mail', domain: 'royalmail.com', country: 'United Kingdom', region: 'Europe', category: 'postal', popular: true, color: '#E60026', accent: '#fff', description: "The UK's designated universal postal service provider delivering nationwide." },
  { id: 'canada-post', name: 'Canada Post', domain: 'canadapost-postescanada.ca', country: 'Canada', region: 'North America', category: 'postal', popular: false, color: '#E31837', accent: '#fff', description: "Canada's primary postal operator delivering to every address in Canada." },
  { id: 'australia-post', name: 'Australia Post', domain: 'auspost.com.au', country: 'Australia', region: 'Oceania', category: 'postal', popular: true, color: '#F36F21', accent: '#fff', description: "Australia's national postal service delivering parcels and letters across the country." },
  { id: 'japan-post', name: 'Japan Post', domain: 'japanpost.jp', country: 'Japan', region: 'Asia', category: 'postal', popular: true, color: '#E60012', accent: '#fff', description: "Japan's national postal and logistics service with global delivery options." },
  { id: 'india-post', name: 'India Post', domain: 'indiapost.gov.in', country: 'India', region: 'Asia', category: 'postal', popular: true, color: '#E31837', accent: '#fff', description: "India's government-operated postal system — one of the largest postal networks in the world." },
  { id: 'china-post', name: 'China Post', domain: 'chinapost.com.cn', country: 'China', region: 'Asia', category: 'postal', popular: false, color: '#006633', accent: '#fff', description: "Official postal service of the People's Republic of China with global reach." },
  { id: 'deutsche-post', name: 'Deutsche Post', domain: 'deutschepost.de', country: 'Germany', region: 'Europe', category: 'postal', popular: false, color: '#FFCC00', accent: '#000', description: "Germany's national mail and parcel service, part of the DHL Group." },
  { id: 'la-poste', name: 'La Poste', domain: 'laposte.fr', country: 'France', region: 'Europe', category: 'postal', popular: false, color: '#003DA5', accent: '#FFD700', description: "France's national postal service offering mail, parcel and banking services." },
  { id: 'correos', name: 'Correos', domain: 'correos.es', country: 'Spain', region: 'Europe', category: 'postal', popular: false, color: '#FFCC00', accent: '#003DA5', description: "Spain's national postal operator providing mail and parcel delivery services." },
  { id: 'poste-italiane', name: 'Poste Italiane', domain: 'poste.it', country: 'Italy', region: 'Europe', category: 'postal', popular: false, color: '#003DA5', accent: '#FFD700', description: "Italy's postal service providing mail delivery, logistics, and financial services." },
  { id: 'bpost', name: 'bpost', domain: 'bpost.be', country: 'Belgium', region: 'Europe', category: 'postal', popular: false, color: '#E31837', accent: '#fff', description: "Belgium's national postal operator for domestic and international shipments." },
  { id: 'postnl', name: 'PostNL', domain: 'postnl.nl', country: 'Netherlands', region: 'Europe', category: 'postal', popular: false, color: '#FF6600', accent: '#fff', description: "Netherlands' leading postal and parcel service for domestic and cross-border delivery." },
  { id: 'swiss-post', name: 'Swiss Post', domain: 'post.ch', country: 'Switzerland', region: 'Europe', category: 'postal', popular: false, color: '#FFD700', accent: '#E31837', description: "Switzerland's national postal service known for precision and reliability." },
  { id: 'austria-post', name: 'Austrian Post', domain: 'post.at', country: 'Austria', region: 'Europe', category: 'postal', popular: false, color: '#FFD700', accent: '#E31837', description: "Austria's national postal and logistics company for domestic and international parcels." },
  { id: 'post-nord', name: 'PostNord', domain: 'postnord.com', country: 'Sweden', region: 'Europe', category: 'postal', popular: false, color: '#003DA5', accent: '#fff', description: "Nordic region's leading postal and logistics company serving Sweden and Denmark." },
  { id: 'posti', name: 'Posti', domain: 'posti.fi', country: 'Finland', region: 'Europe', category: 'postal', popular: false, color: '#E31837', accent: '#fff', description: "Finland's national postal service handling mail and parcels nationwide." },
  { id: 'an-post', name: 'An Post', domain: 'anpost.com', country: 'Ireland', region: 'Europe', category: 'postal', popular: false, color: '#006633', accent: '#fff', description: "Ireland's national postal service for domestic and international mail and parcels." },
  { id: 'singpost', name: 'SingPost', domain: 'singpost.com', country: 'Singapore', region: 'Asia', category: 'postal', popular: false, color: '#E31837', accent: '#fff', description: "Singapore Post — the national postal service for Singapore's domestic and cross-border deliveries." },
  { id: 'pos-malaysia', name: 'Pos Malaysia', domain: 'pos.com.my', country: 'Malaysia', region: 'Asia', category: 'postal', popular: false, color: '#003DA5', accent: '#E31837', description: "Malaysia's national postal and parcel service provider." },
  { id: 'thailand-post', name: 'Thailand Post', domain: 'thailandpost.co.th', country: 'Thailand', region: 'Asia', category: 'postal', popular: false, color: '#E31837', accent: '#003DA5', description: "Thailand's national postal service for domestic and international delivery." },
  { id: 'korea-post', name: 'Korea Post', domain: 'epost.go.kr', country: 'South Korea', region: 'Asia', category: 'postal', popular: false, color: '#E31837', accent: '#003DA5', description: "South Korea's national postal operator providing mail and parcel services." },
  { id: 'nz-post', name: 'NZ Post', domain: 'nzpost.co.nz', country: 'New Zealand', region: 'Oceania', category: 'postal', popular: false, color: '#E31837', accent: '#fff', description: "New Zealand's national postal service for parcels and mail delivery." },
  { id: 'correios', name: 'Correios', domain: 'correios.com.br', country: 'Brazil', region: 'South America', category: 'postal', popular: false, color: '#FFD700', accent: '#003DA5', description: "Brazil's national postal service — the largest in South America." },
  { id: 'correo-argentino', name: 'Correo Argentino', domain: 'correoargentino.com.ar', country: 'Argentina', region: 'South America', category: 'postal', popular: false, color: '#74ACDF', accent: '#fff', description: "Argentina's official postal service for domestic and international mail." },
  { id: 'south-african-post', name: 'South African Post', domain: 'postoffice.co.za', country: 'South Africa', region: 'Middle East & Africa', category: 'postal', popular: false, color: '#E31837', accent: '#006633', description: "South Africa's national postal service providing mail and parcel delivery." },
  { id: 'egypt-post', name: 'Egypt Post', domain: 'egyptpost.org', country: 'Egypt', region: 'Middle East & Africa', category: 'postal', popular: false, color: '#006633', accent: '#fff', description: "Egypt's national postal service, one of the oldest in Africa and the Middle East." },
  { id: 'israel-post', name: 'Israel Post', domain: 'israelpost.co.il', country: 'Israel', region: 'Middle East & Africa', category: 'postal', popular: false, color: '#003DA5', accent: '#fff', description: "Israel's national postal company providing mail and parcel services." },

  // ── Regional / Indian Carriers ──
  { id: 'bluedart', name: 'Blue Dart', domain: 'bluedart.com', country: 'India', region: 'Asia', category: 'regional', popular: true, color: '#003087', accent: '#fff', description: "India's premier express logistics company and DHL partner, serving 35,000+ locations." },
  { id: 'delhivery', name: 'Delhivery', domain: 'delhivery.com', country: 'India', region: 'Asia', category: 'regional', popular: true, color: '#D2192B', accent: '#fff', description: "India's largest fully integrated logistics provider serving 18,000+ pin codes." },
  { id: 'dtdc', name: 'DTDC', domain: 'dtdc.in', country: 'India', region: 'Asia', category: 'regional', popular: true, color: '#F78F1E', accent: '#fff', description: "One of India's leading express parcel delivery companies with 10,000+ offices." },
  { id: 'ekart', name: 'Ekart Logistics', domain: 'ekartlogistics.com', country: 'India', region: 'Asia', category: 'regional', popular: false, color: '#2874F0', accent: '#FFE500', description: "Flipkart's logistics arm — one of India's largest e-commerce delivery networks." },
  { id: 'xpressbees', name: 'XpressBees', domain: 'xpressbees.com', country: 'India', region: 'Asia', category: 'regional', popular: false, color: '#FFD700', accent: '#000', description: 'Fast-growing Indian logistics company specializing in e-commerce deliveries.' },
  { id: 'shadowfax', name: 'Shadowfax', domain: 'shadowfax.in', country: 'India', region: 'Asia', category: 'regional', popular: false, color: '#000', accent: '#FF6600', description: 'Technology-driven logistics company in India for hyperlocal and express delivery.' },
  { id: 'ecom-express', name: 'Ecom Express', domain: 'ecomexpress.in', country: 'India', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: 'Indian e-commerce logistics company specializing in last-mile delivery.' },
  { id: 'professional-couriers', name: 'Professional Couriers', domain: 'tpcindia.com', country: 'India', region: 'Asia', category: 'regional', popular: false, color: '#003DA5', accent: '#FFD700', description: "One of India's oldest and largest private courier companies with nationwide coverage." },

  // ── Regional / US & Americas ──
  { id: 'ontrac', name: 'OnTrac', domain: 'ontrac.com', country: 'United States', region: 'North America', category: 'regional', popular: false, color: '#003DA5', accent: '#fff', description: 'Regional US parcel carrier serving western states with next-day delivery options.' },
  { id: 'lasership', name: 'LaserShip', domain: 'lasership.com', country: 'United States', region: 'North America', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: 'US regional last-mile delivery provider serving the eastern United States.' },
  { id: 'purolator', name: 'Purolator', domain: 'purolator.com', country: 'Canada', region: 'North America', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: "Canada's leading integrated freight, package, and logistics solutions provider." },
  { id: 'estafeta', name: 'Estafeta', domain: 'estafeta.com', country: 'Mexico', region: 'North America', category: 'regional', popular: false, color: '#E31837', accent: '#003DA5', description: "Mexico's leading express delivery company for domestic and cross-border parcels." },
  { id: 'chilexpress', name: 'Chilexpress', domain: 'chilexpress.cl', country: 'Chile', region: 'South America', category: 'regional', popular: false, color: '#FF6600', accent: '#fff', description: "Chile's main private courier and parcel delivery service." },

  // ── Regional / Europe ──
  { id: 'dpd', name: 'DPD', domain: 'dpd.com', country: 'Germany', region: 'Europe', category: 'regional', popular: false, color: '#DC0032', accent: '#fff', description: "One of Europe's leading parcel delivery networks with operations in 230+ countries." },
  { id: 'gls', name: 'GLS', domain: 'gls-group.com', country: 'Netherlands', region: 'Europe', category: 'regional', popular: false, color: '#003DA5', accent: '#FFD700', description: 'Pan-European parcel service provider offering reliable B2B and B2C deliveries.' },
  { id: 'hermes', name: 'Evri (Hermes)', domain: 'evri.com', country: 'United Kingdom', region: 'Europe', category: 'regional', popular: false, color: '#7B2D8E', accent: '#fff', description: "UK's largest dedicated parcel delivery company, formerly known as Hermes." },
  { id: 'yodel', name: 'Yodel', domain: 'yodel.co.uk', country: 'United Kingdom', region: 'Europe', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: 'UK-based parcel carrier delivering millions of parcels annually for major retailers.' },
  { id: 'colissimo', name: 'Colissimo', domain: 'colissimo.fr', country: 'France', region: 'Europe', category: 'regional', popular: false, color: '#003DA5', accent: '#FFD700', description: "La Poste's parcel delivery brand for domestic and international shipments from France." },
  { id: 'seur', name: 'SEUR', domain: 'seur.com', country: 'Spain', region: 'Europe', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: "Spain's leading express courier service, part of the DPD Group." },
  { id: 'bartolini', name: 'BRT (Bartolini)', domain: 'brt.it', country: 'Italy', region: 'Europe', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: "Italy's leading express courier for domestic B2B and B2C parcel delivery." },
  { id: 'mondial-relay', name: 'Mondial Relay', domain: 'mondialrelay.fr', country: 'France', region: 'Europe', category: 'regional', popular: false, color: '#E31837', accent: '#003DA5', description: 'European parcel delivery network specializing in pick-up point delivery across Europe.' },
  { id: 'inpost', name: 'InPost', domain: 'inpost.eu', country: 'Poland', region: 'Europe', category: 'regional', popular: false, color: '#FFD700', accent: '#000', description: 'Polish logistics company known for its automated parcel lockers across Europe.' },
  { id: 'omniva', name: 'Omniva', domain: 'omniva.ee', country: 'Estonia', region: 'Europe', category: 'regional', popular: false, color: '#FF6600', accent: '#fff', description: 'Estonian state-owned postal and logistics company serving the Baltics.' },
  { id: 'cainiao', name: 'Cainiao', domain: 'cainiao.com', country: 'China', region: 'Asia', category: 'regional', popular: false, color: '#FF6600', accent: '#fff', description: "Alibaba Group's logistics platform connecting global delivery networks." },

  // ── Regional / Asia-Pacific ──
  { id: 'yamato', name: 'Yamato Transport', domain: 'kuronekoyamato.co.jp', country: 'Japan', region: 'Asia', category: 'regional', popular: false, color: '#006633', accent: '#FFD700', description: "Japan's largest door-to-door delivery service known as Kuroneko (Black Cat)." },
  { id: 'sagawa', name: 'Sagawa Express', domain: 'sagawa-exp.co.jp', country: 'Japan', region: 'Asia', category: 'regional', popular: false, color: '#003DA5', accent: '#fff', description: "One of Japan's major express delivery companies for domestic parcels." },
  { id: 'zte', name: 'ZTO Express', domain: 'zto.com', country: 'China', region: 'Asia', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: "One of China's largest express delivery companies by parcel volume." },
  { id: 'yto', name: 'YTO Express', domain: 'yto.net.cn', country: 'China', region: 'Asia', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: 'Major Chinese express delivery company serving domestic and international routes.' },
  { id: 'sto', name: 'STO Express', domain: 'sto.cn', country: 'China', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: 'Leading Chinese express delivery service with nationwide coverage.' },
  { id: 'best-express', name: 'BEST Express', domain: 'best-inc.com', country: 'China', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#003DA5', description: 'Chinese express delivery and supply chain management service provider.' },
  { id: 'jt-express', name: 'J&T Express', domain: 'jtexpress.com', country: 'Indonesia', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: "Southeast Asia's fast-growing express delivery company operating in 13 countries." },
  { id: 'ninja-van', name: 'Ninja Van', domain: 'ninjavan.co', country: 'Singapore', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: "Southeast Asia's leading last-mile logistics company across 6 countries." },
  { id: 'kerry-express', name: 'Kerry Express', domain: 'kerryexpress.com', country: 'Thailand', region: 'Asia', category: 'regional', popular: false, color: '#FF6600', accent: '#fff', description: 'Leading express delivery service in Thailand with nationwide coverage.' },
  { id: 'grab-express', name: 'Grab Express', domain: 'grab.com', country: 'Singapore', region: 'Asia', category: 'regional', popular: false, color: '#006633', accent: '#fff', description: "Grab's same-day delivery service across Southeast Asian markets." },
  { id: 'lbc-express', name: 'LBC Express', domain: 'lbcexpress.com', country: 'Philippines', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#003DA5', description: "Philippines' largest express courier, cargo, and money service company." },
  { id: 'viettel-post', name: 'Viettel Post', domain: 'viettelpost.com.vn', country: 'Vietnam', region: 'Asia', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: "Vietnam's leading express delivery and postal service provider." },

  // ── Middle East & Africa ──
  { id: 'fetchr', name: 'Fetchr', domain: 'fetchr.us', country: 'UAE', region: 'Middle East & Africa', category: 'regional', popular: false, color: '#003DA5', accent: '#00C9A7', description: 'UAE-based technology logistics company using GPS-based deliveries.' },
  { id: 'smsa', name: 'SMSA Express', domain: 'smsaexpress.com', country: 'Saudi Arabia', region: 'Middle East & Africa', category: 'regional', popular: false, color: '#003DA5', accent: '#006633', description: "Saudi Arabia's leading express transportation and logistics company." },
  { id: 'skynet', name: 'SkyNet Worldwide', domain: 'skynetwwex.com', country: 'UAE', region: 'Middle East & Africa', category: 'regional', popular: false, color: '#003DA5', accent: '#E31837', description: 'Global courier and logistics network with strong Middle East and South Asia presence.' },
  { id: 'the-courier-guy', name: 'The Courier Guy', domain: 'thecourierguy.co.za', country: 'South Africa', region: 'Middle East & Africa', category: 'regional', popular: false, color: '#003DA5', accent: '#FFD700', description: "South Africa's leading overnight courier service for domestic parcels." },
  { id: 'jumia-logistics', name: 'Jumia Logistics', domain: 'jumia.com', country: 'Nigeria', region: 'Middle East & Africa', category: 'regional', popular: false, color: '#FF6600', accent: '#fff', description: "Africa's largest e-commerce logistics network across 11 countries." },

  // ── Oceania ──
  { id: 'toll', name: 'Toll Group', domain: 'tollgroup.com', country: 'Australia', region: 'Oceania', category: 'regional', popular: false, color: '#E31837', accent: '#fff', description: "Australia's leading logistics provider for express parcels, freight, and warehousing." },
  { id: 'startrack', name: 'StarTrack', domain: 'startrack.com.au', country: 'Australia', region: 'Oceania', category: 'regional', popular: false, color: '#003DA5', accent: '#FFD700', description: "Australia Post's premium parcel and express freight delivery service." },
  { id: 'fastway', name: 'Aramex (Fastway)', domain: 'fastway.com.au', country: 'Australia', region: 'Oceania', category: 'regional', popular: false, color: '#006633', accent: '#fff', description: 'Australian franchise-based courier service, now part of Aramex.' },
  { id: 'courierpost', name: 'CourierPost', domain: 'courierpost.co.nz', country: 'New Zealand', region: 'Oceania', category: 'regional', popular: false, color: '#E31837', accent: '#003DA5', description: "New Zealand's premier business courier for next-day parcel delivery." },
]

export const REGIONS: string[] = [
  'North America',
  'Europe',
  'Asia',
  'Middle East & Africa',
  'South America',
  'Oceania',
]

export const CATEGORY_LABELS: Record<CarrierCategory, string> = {
  express: 'Express Couriers',
  postal: 'Postal Services',
  regional: 'Regional Carriers',
}

export function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim()
  if (clean.length <= 4 && !clean.includes(' ')) return clean
  const words = clean.split(/\s+/)
  if (words.length === 1) return clean.slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

export function isLightColor(hex: string): boolean {
  const h = String(hex).replace('#', '')
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h.padEnd(6, '0')
  const n = parseInt(x.slice(0, 6), 16)
  if (isNaN(n)) return true
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return r * 299 + g * 587 + b * 114 > 148000
}

interface RawCarrier {
  id: string
  country: string
  name: string
  logoUrl: string
  nameZhCn?: string
  nameZhHk?: string
  url?: string
  tel?: string
}

const RAW_ROWS = ((): RawCarrier[] => {
  const rows = (carriersJson as { data: RawCarrier[] }).data
  const seen = new Set<string>()
  const unique: RawCarrier[] = []
  for (const row of rows) {
    if (seen.has(row.id)) continue
    seen.add(row.id)
    unique.push(row)
  }
  return unique
})()

// ── Slug ──────────────────────────────────────────────────────────────────────

function slugify(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ── ISO country code → display name ───────────────────────────────────────────

const ISO_TO_COUNTRY: Record<string, string> = {
  AF: 'Afghanistan', AL: 'Albania', DZ: 'Algeria', AS: 'American Samoa',
  AD: 'Andorra', AO: 'Angola', AI: 'Anguilla', AG: 'Antigua and Barbuda',
  AR: 'Argentina', AM: 'Armenia', AW: 'Aruba', AU: 'Australia',
  AT: 'Austria', AZ: 'Azerbaijan', BS: 'Bahamas', BH: 'Bahrain',
  BD: 'Bangladesh', BB: 'Barbados', BY: 'Belarus', BE: 'Belgium',
  BZ: 'Belize', BJ: 'Benin', BM: 'Bermuda', BT: 'Bhutan',
  BO: 'Bolivia', BA: 'Bosnia and Herzegovina', BW: 'Botswana', BR: 'Brazil',
  IO: 'British Indian Ocean Territory', BN: 'Brunei', BG: 'Bulgaria',
  BF: 'Burkina Faso', BI: 'Burundi', KH: 'Cambodia', CM: 'Cameroon',
  CA: 'Canada', CV: 'Cape Verde', KY: 'Cayman Islands',
  CF: 'Central African Republic', TD: 'Chad', CL: 'Chile', CN: 'China',
  CX: 'Christmas Island', CC: 'Cocos Islands', CO: 'Colombia', KM: 'Comoros',
  CG: 'Congo', CD: 'DR Congo', CK: 'Cook Islands', CR: 'Costa Rica',
  CI: "Côte d'Ivoire", HR: 'Croatia', CU: 'Cuba', CW: 'Curaçao',
  CY: 'Cyprus', CZ: 'Czech Republic', DK: 'Denmark', DJ: 'Djibouti',
  DM: 'Dominica', DO: 'Dominican Republic', EC: 'Ecuador', EG: 'Egypt',
  SV: 'El Salvador', GQ: 'Equatorial Guinea', ER: 'Eritrea', EE: 'Estonia',
  SZ: 'Eswatini', ET: 'Ethiopia', FK: 'Falkland Islands', FO: 'Faroe Islands',
  FJ: 'Fiji', FI: 'Finland', FR: 'France', GF: 'French Guiana',
  PF: 'French Polynesia', GA: 'Gabon', GM: 'Gambia', GE: 'Georgia',
  DE: 'Germany', GH: 'Ghana', GI: 'Gibraltar', GR: 'Greece',
  GL: 'Greenland', GD: 'Grenada', GP: 'Guadeloupe', GU: 'Guam',
  GT: 'Guatemala', GG: 'Guernsey', GN: 'Guinea', GW: 'Guinea-Bissau',
  GY: 'Guyana', HT: 'Haiti', HN: 'Honduras', HK: 'Hong Kong',
  HU: 'Hungary', IS: 'Iceland', IN: 'India', ID: 'Indonesia',
  IR: 'Iran', IQ: 'Iraq', IE: 'Ireland', IM: 'Isle of Man',
  IL: 'Israel', IT: 'Italy', JM: 'Jamaica', JP: 'Japan',
  JE: 'Jersey', JO: 'Jordan', KZ: 'Kazakhstan', KE: 'Kenya',
  KI: 'Kiribati', KP: 'North Korea', KR: 'South Korea', KW: 'Kuwait',
  KG: 'Kyrgyzstan', LA: 'Laos', LV: 'Latvia', LB: 'Lebanon',
  LS: 'Lesotho', LR: 'Liberia', LY: 'Libya', LI: 'Liechtenstein',
  LT: 'Lithuania', LU: 'Luxembourg', MO: 'Macao', MG: 'Madagascar',
  MW: 'Malawi', MY: 'Malaysia', MV: 'Maldives', ML: 'Mali',
  MT: 'Malta', MH: 'Marshall Islands', MQ: 'Martinique', MR: 'Mauritania',
  MU: 'Mauritius', YT: 'Mayotte', MX: 'Mexico', FM: 'Micronesia',
  MD: 'Moldova', MC: 'Monaco', MN: 'Mongolia', ME: 'Montenegro',
  MS: 'Montserrat', MA: 'Morocco', MZ: 'Mozambique', MM: 'Myanmar',
  NA: 'Namibia', NR: 'Nauru', NP: 'Nepal', NL: 'Netherlands',
  NC: 'New Caledonia', NZ: 'New Zealand', NI: 'Nicaragua', NE: 'Niger',
  NG: 'Nigeria', NU: 'Niue', NF: 'Norfolk Island', MK: 'North Macedonia',
  MP: 'Northern Mariana Islands', NO: 'Norway', OM: 'Oman', PK: 'Pakistan',
  PW: 'Palau', PS: 'Palestine', PA: 'Panama', PG: 'Papua New Guinea',
  PY: 'Paraguay', PE: 'Peru', PH: 'Philippines', PN: 'Pitcairn',
  PL: 'Poland', PT: 'Portugal', PR: 'Puerto Rico', QA: 'Qatar',
  RE: 'Réunion', RO: 'Romania', RU: 'Russia', RW: 'Rwanda',
  BL: 'Saint Barthélemy', SH: 'Saint Helena', KN: 'Saint Kitts and Nevis',
  LC: 'Saint Lucia', MF: 'Saint Martin', PM: 'Saint Pierre and Miquelon',
  VC: 'Saint Vincent and the Grenadines', WS: 'Samoa', SM: 'San Marino',
  ST: 'São Tomé and Príncipe', SA: 'Saudi Arabia', SN: 'Senegal',
  RS: 'Serbia', SC: 'Seychelles', SL: 'Sierra Leone', SG: 'Singapore',
  SX: 'Sint Maarten', SK: 'Slovakia', SI: 'Slovenia', SB: 'Solomon Islands',
  SO: 'Somalia', ZA: 'South Africa', SS: 'South Sudan', ES: 'Spain',
  LK: 'Sri Lanka', SD: 'Sudan', SR: 'Suriname', SE: 'Sweden',
  CH: 'Switzerland', SY: 'Syria', TW: 'Taiwan', TJ: 'Tajikistan',
  TZ: 'Tanzania', TH: 'Thailand', TL: 'Timor-Leste', TG: 'Togo',
  TK: 'Tokelau', TO: 'Tonga', TT: 'Trinidad and Tobago', TN: 'Tunisia',
  TR: 'Turkey', TM: 'Turkmenistan', TC: 'Turks and Caicos', TV: 'Tuvalu',
  UG: 'Uganda', UA: 'Ukraine', AE: 'UAE', GB: 'United Kingdom',
  UK: 'United Kingdom', US: 'United States', UY: 'Uruguay', UZ: 'Uzbekistan',
  VU: 'Vanuatu', VA: 'Vatican City', VE: 'Venezuela', VN: 'Vietnam',
  VG: 'British Virgin Islands', VI: 'US Virgin Islands', WF: 'Wallis and Futuna',
  EH: 'Western Sahara', YE: 'Yemen', ZM: 'Zambia', ZW: 'Zimbabwe',
}

// ── ISO country code → region ─────────────────────────────────────────────────
// Six regions matching REGIONS above.

const ISO_TO_REGION: Record<string, string> = {
  // North America
  US: 'North America', CA: 'North America', MX: 'North America',
  GT: 'North America', BZ: 'North America', SV: 'North America',
  HN: 'North America', NI: 'North America', CR: 'North America',
  PA: 'North America', CU: 'North America', JM: 'North America',
  HT: 'North America', DO: 'North America', PR: 'North America',
  BS: 'North America', BB: 'North America', TT: 'North America',
  GD: 'North America', LC: 'North America', VC: 'North America',
  DM: 'North America', AG: 'North America', KN: 'North America',
  KY: 'North America', BM: 'North America', AI: 'North America',
  VG: 'North America', VI: 'North America', TC: 'North America',
  AW: 'North America', CW: 'North America', SX: 'North America',
  GP: 'North America', MQ: 'North America', BL: 'North America',
  MF: 'North America', PM: 'North America', MS: 'North America',
  // Europe
  GB: 'Europe', UK: 'Europe', IE: 'Europe', FR: 'Europe', DE: 'Europe',
  IT: 'Europe', ES: 'Europe', PT: 'Europe', NL: 'Europe', BE: 'Europe',
  LU: 'Europe', CH: 'Europe', AT: 'Europe', LI: 'Europe', MC: 'Europe',
  AD: 'Europe', SM: 'Europe', VA: 'Europe', MT: 'Europe', CY: 'Europe',
  GR: 'Europe', AL: 'Europe', MK: 'Europe', RS: 'Europe', ME: 'Europe',
  BA: 'Europe', HR: 'Europe', SI: 'Europe', HU: 'Europe', SK: 'Europe',
  CZ: 'Europe', PL: 'Europe', LT: 'Europe', LV: 'Europe', EE: 'Europe',
  FI: 'Europe', SE: 'Europe', NO: 'Europe', DK: 'Europe', IS: 'Europe',
  FO: 'Europe', GL: 'Europe', RU: 'Europe', BY: 'Europe', UA: 'Europe',
  MD: 'Europe', RO: 'Europe', BG: 'Europe', GI: 'Europe', GG: 'Europe',
  JE: 'Europe', IM: 'Europe',
  // Asia
  CN: 'Asia', HK: 'Asia', MO: 'Asia', TW: 'Asia', JP: 'Asia',
  KR: 'Asia', KP: 'Asia', MN: 'Asia', VN: 'Asia', LA: 'Asia',
  KH: 'Asia', TH: 'Asia', MM: 'Asia', MY: 'Asia', SG: 'Asia',
  ID: 'Asia', PH: 'Asia', BN: 'Asia', TL: 'Asia', IN: 'Asia',
  PK: 'Asia', BD: 'Asia', NP: 'Asia', BT: 'Asia', LK: 'Asia',
  MV: 'Asia', AF: 'Asia', KZ: 'Asia', UZ: 'Asia', KG: 'Asia',
  TJ: 'Asia', TM: 'Asia',
  // Middle East & Africa
  AE: 'Middle East & Africa', SA: 'Middle East & Africa',
  QA: 'Middle East & Africa', BH: 'Middle East & Africa',
  KW: 'Middle East & Africa', OM: 'Middle East & Africa',
  YE: 'Middle East & Africa', IQ: 'Middle East & Africa',
  IR: 'Middle East & Africa', SY: 'Middle East & Africa',
  LB: 'Middle East & Africa', JO: 'Middle East & Africa',
  IL: 'Middle East & Africa', PS: 'Middle East & Africa',
  TR: 'Middle East & Africa', AM: 'Middle East & Africa',
  AZ: 'Middle East & Africa', GE: 'Middle East & Africa',
  EG: 'Middle East & Africa', LY: 'Middle East & Africa',
  TN: 'Middle East & Africa', DZ: 'Middle East & Africa',
  MA: 'Middle East & Africa', SD: 'Middle East & Africa',
  SS: 'Middle East & Africa', ET: 'Middle East & Africa',
  ER: 'Middle East & Africa', DJ: 'Middle East & Africa',
  SO: 'Middle East & Africa', KE: 'Middle East & Africa',
  UG: 'Middle East & Africa', TZ: 'Middle East & Africa',
  RW: 'Middle East & Africa', BI: 'Middle East & Africa',
  MG: 'Middle East & Africa', MU: 'Middle East & Africa',
  SC: 'Middle East & Africa', KM: 'Middle East & Africa',
  YT: 'Middle East & Africa', RE: 'Middle East & Africa',
  MZ: 'Middle East & Africa', MW: 'Middle East & Africa',
  ZM: 'Middle East & Africa', ZW: 'Middle East & Africa',
  ZA: 'Middle East & Africa', LS: 'Middle East & Africa',
  SZ: 'Middle East & Africa', BW: 'Middle East & Africa',
  NA: 'Middle East & Africa', AO: 'Middle East & Africa',
  CD: 'Middle East & Africa', CG: 'Middle East & Africa',
  GA: 'Middle East & Africa', GQ: 'Middle East & Africa',
  ST: 'Middle East & Africa', CM: 'Middle East & Africa',
  NG: 'Middle East & Africa', BJ: 'Middle East & Africa',
  TG: 'Middle East & Africa', GH: 'Middle East & Africa',
  CI: 'Middle East & Africa', LR: 'Middle East & Africa',
  SL: 'Middle East & Africa', GN: 'Middle East & Africa',
  GW: 'Middle East & Africa', SN: 'Middle East & Africa',
  GM: 'Middle East & Africa', CV: 'Middle East & Africa',
  MR: 'Middle East & Africa', ML: 'Middle East & Africa',
  BF: 'Middle East & Africa', NE: 'Middle East & Africa',
  TD: 'Middle East & Africa', CF: 'Middle East & Africa',
  SH: 'Middle East & Africa', EH: 'Middle East & Africa',
  // South America
  BR: 'South America', AR: 'South America', CL: 'South America',
  UY: 'South America', PY: 'South America', BO: 'South America',
  PE: 'South America', EC: 'South America', CO: 'South America',
  VE: 'South America', GY: 'South America', SR: 'South America',
  GF: 'South America', FK: 'South America',
  // Oceania
  AU: 'Oceania', NZ: 'Oceania', FJ: 'Oceania', PG: 'Oceania',
  SB: 'Oceania', VU: 'Oceania', NC: 'Oceania', PF: 'Oceania',
  WS: 'Oceania', TO: 'Oceania', KI: 'Oceania', TV: 'Oceania',
  NR: 'Oceania', MH: 'Oceania', FM: 'Oceania', PW: 'Oceania',
  CK: 'Oceania', NU: 'Oceania', AS: 'Oceania', GU: 'Oceania',
  MP: 'Oceania', WF: 'Oceania', NF: 'Oceania', CX: 'Oceania',
  CC: 'Oceania', PN: 'Oceania', TK: 'Oceania',
}

// ── Category heuristic ────────────────────────────────────────────────────────

const POSTAL_RE = /\b(post|mail|postal|correo|correios|poste|posta|posten|posti|posti\.|posten\.|posten\b|royal mail|deutsche post|la poste|an post|nz post|usps|chronopost|pochta)/i
const EXPRESS_RE = /\b(express|courier|dhl|fedex|tnt|ups|aramex|sf-?express|sf express)/i

function inferCategory(name: string): CarrierCategory {
  if (EXPRESS_RE.test(name)) return 'express'
  if (POSTAL_RE.test(name)) return 'postal'
  return 'regional'
}

// ── Domain from URL ───────────────────────────────────────────────────────────

function domainFromUrl(url: string | undefined): string | undefined {
  if (!url) return undefined
  try {
    const u = new URL(url.includes('://') ? url : `http://${url}`)
    return u.hostname.replace(/^www\./, '')
  } catch {
    return undefined
  }
}

// ── Merge ─────────────────────────────────────────────────────────────────────

const OVERLAY_BY_SLUG = new Map(CURATED_OVERLAY.map((c) => [c.id, c]))
const usedSlugs = new Set<string>()

function uniqueSlug(base: string, numericId: string): string {
  const root = base || `carrier-${numericId}`
  if (!usedSlugs.has(root)) return root
  const withId = `${root}-${numericId}`
  if (!usedSlugs.has(withId)) return withId
  let n = 2
  while (usedSlugs.has(`${withId}-${n}`)) n++
  return `${withId}-${n}`
}

function transformRow(row: RawCarrier): DirectoryCarrier {
  const baseSlug = slugify(row.name)
  const slug = uniqueSlug(baseSlug, row.id)
  usedSlugs.add(slug)

  const country = ISO_TO_COUNTRY[row.country] ?? row.country
  const region = ISO_TO_REGION[row.country] ?? 'Other'
  const category = inferCategory(row.name)
  const domain = domainFromUrl(row.url)

  const auto: DirectoryCarrier = {
    id: slug,
    numericId: row.id,
    name: row.name,
    country,
    region,
    category,
    popular: false,
    domain,
    logoUrl: row.logoUrl,
    website: row.url,
    tel: row.tel,
  }

  const overlay = OVERLAY_BY_SLUG.get(slug)
  if (overlay) {
    return {
      ...auto,
      ...overlay,
      // keep auto-derived fields when overlay didn't define them
      logoUrl: overlay.logoUrl ?? auto.logoUrl,
      website: overlay.website ?? auto.website,
      tel: overlay.tel ?? auto.tel,
      numericId: auto.numericId,
    }
  }
  return auto
}

// Overlay-only entries (no matching JSON row by slug) — keep them so we don't
// lose curated carriers that aren't in the 17track dataset.
function leftoverOverlay(): DirectoryCarrier[] {
  const out: DirectoryCarrier[] = []
  for (const c of CURATED_OVERLAY) {
    if (!usedSlugs.has(c.id)) {
      usedSlugs.add(c.id)
      out.push(c)
    }
  }
  return out
}

export const CARRIER_DIRECTORY: DirectoryCarrier[] = [
  ...RAW_ROWS.map(transformRow),
  ...leftoverOverlay(),
]

export const CARRIER_BY_SLUG = new Map(
  CARRIER_DIRECTORY.map((c) => [c.id, c]),
)

export const POPULAR_SLUGS: string[] = CARRIER_DIRECTORY
  .filter((c) => c.popular)
  .map((c) => c.id)

/**
 * Carriers surfaced in the UI directory. We only show carriers that have been
 * released to the sitemap (see sitemapReleases.ts) so we don't expose pages
 * that aren't yet advertised for indexing. Reveal more by extending the
 * sitemap batches.
 */
export const VISIBLE_CARRIERS: DirectoryCarrier[] = CARRIER_DIRECTORY.filter(
  (c) => RELEASED_CARRIER_SLUGS.has(c.id),
)
