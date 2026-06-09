import { BrandLogo } from '@/components/ui/BrandLogo'

export interface OrderPlatform {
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
): OrderPlatform {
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

export const orderPlatforms: OrderPlatform[] = [
  makeRow(
    'ebay',
    'eBay Order Tracking',
    'ebay.com',
    '#E53238',
    "Track your eBay purchases in real-time. eBay connects millions of buyers and sellers worldwide. Once shipped, use Parceler to follow your parcel from the seller's door to yours with live status updates.",
  ),
  makeRow(
    'amazon',
    'Amazon Order Tracking',
    'amazon.com',
    '#FF6600',
    'Track Amazon shipments across carriers like UPS, FedEx, USPS, and Amazon Logistics. Get unified updates for all your Amazon orders without switching between apps or websites.',
  ),
  makeRow(
    'shopee',
    'Shopee Order Tracking',
    'shopee.com',
    '#EE4D2D',
    "Stay on top of your Shopee orders across Southeast Asia. Shopee is one of Asia's largest eCommerce platforms. Track your parcels end-to-end with accurate status updates through Parceler.",
  ),
  makeRow(
    'meesho',
    'Meesho Order Tracking',
    'meesho.com',
    '#FF4747',
    "Track your Meesho orders shipped via Valmo, Delhivery, and other logistics partners. Meesho is India's fastest-growing social commerce platform — keep tabs on every shipment with Parceler.",
  ),
  makeRow(
    'flipkart',
    'Flipkart Order Tracking',
    'flipkart.com',
    '#2874F0',
    "Monitor Flipkart deliveries shipped via Ekart Logistics and partner carriers. India's largest homegrown marketplace — Parceler gives you a single place to watch all your Flipkart parcels move.",
  ),
  makeRow(
    'aliexpress',
    'AliExpress Order Tracking',
    'aliexpress.com',
    '#FF6000',
    'Track AliExpress shipments from China to your doorstep via Cainiao, 4PX, YunExpress and more. AliExpress ships to 220+ countries — Parceler makes following your international order effortless.',
  ),
  makeRow(
    'temu',
    'Temu Order Tracking',
    'temu.com',
    '#FB7701',
    "Track Temu orders shipped worldwide via USPS, J&T Express, Cainiao and other partners. Temu is one of the fastest-growing online marketplaces — paste your tracking number into Parceler to follow it from warehouse to door.",
  ),
  makeRow(
    'shein',
    'SHEIN Order Tracking',
    'shein.com',
    '#000000',
    'Track SHEIN orders and packages in real time. SHEIN ships fashion worldwide through partners like 4PX, YunExpress and local couriers — Parceler unifies every shipment update in one clean timeline.',
  ),
  makeRow(
    'walmart',
    'Walmart Order Tracking',
    'walmart.com',
    '#0071CE',
    "Track Walmart orders shipped via FedEx, UPS, USPS and Walmart's own delivery network. Get real-time status for pickup and home-delivery purchases — no sign-in required.",
  ),
]
