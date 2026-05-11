// data/carriers.tsx
import { BrandLogo } from './brandLogo'

export interface Carrier {
  id: string;
  name: string;
  domain: string;
  logo: React.ReactNode;
  category: 'express' | 'postal' | 'regional';
  country?: string;
}

function makeCarrier(
  id: string,
  name: string,
  domain: string,
  category: Carrier['category'],
  country?: string,
): Carrier {
  return {
    id,
    name,
    domain,
    category,
    country,
    logo: <BrandLogo domain={domain} name={name} />,
  }
}

export const popularCarriers: Carrier[] = [
  makeCarrier('fedex', 'FedEx', 'fedex.com', 'express'),
  makeCarrier('ups', 'UPS', 'ups.com', 'express'),
  makeCarrier('dhl', 'DHL Express', 'dhl.com', 'express'),
  makeCarrier('usps', 'USPS', 'usps.com', 'postal'),
  makeCarrier('bluedart', 'Bluedart', 'bluedart.com', 'regional'),
  makeCarrier('delhivery', 'Delhivery', 'delhivery.com', 'regional'),
  makeCarrier('dtdc', 'DTDC', 'dtdc.in', 'regional'),
  makeCarrier('royal-mail', 'Royal Mail', 'royalmail.com', 'postal'),
  makeCarrier('aramex', 'Aramex', 'aramex.com', 'express'),
  makeCarrier('australia-post', 'Australia Post', 'auspost.com.au', 'postal'),
  makeCarrier('japan-post', 'Japan Post', 'japanpost.jp', 'postal'),
]

export const carrierCategories = {
  express: 'Express Couriers',
  postal: 'Postal Services',
  regional: 'Regional Carriers',
}

export const allCarriers: Carrier[] = [
  ...popularCarriers,
  makeCarrier('canada-post', 'Canada Post', 'canadapost-postescanada.ca', 'postal'),
  makeCarrier('china-post', 'China Post', 'chinapost.com.cn', 'postal'),
  makeCarrier('india-post', 'India Post', 'indiapost.gov.in', 'postal'),
  makeCarrier('ekart', 'Ekart', 'ekartlogistics.com', 'regional'),
  makeCarrier('xpressbees', 'XpressBees', 'xpressbees.com', 'regional'),
  makeCarrier('shadowfax', 'Shadowfax', 'shadowfax.in', 'regional'),
  makeCarrier('ontrac', 'OnTrac', 'ontrac.com', 'regional'),
  makeCarrier('lasership', 'LaserShip', 'lasership.com', 'regional'),
]
