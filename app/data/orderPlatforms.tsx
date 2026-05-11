// data/orderPlatforms.ts
export interface OrderPlatform {
  id: string;
  name: string;
  logo: React.ReactNode;
  background: string;
  description: string;
  url: string;
}

const PlatformLogo = ({
  bg,
  children,
}: {
  bg: string
  children: React.ReactNode
}) => (
  <svg
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    className="h-9 w-9"
  >
    <rect width={48} height={48} rx={6} fill={bg} />
    {children}
  </svg>
)

export const orderPlatforms: OrderPlatform[] = [
  {
    id: 'ebay',
    name: 'eBay Order Tracking',
    logo: (
      <PlatformLogo bg="#F5F5F5">
        <text x={24} y={32} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={16} fill="#E53935">eBay</text>
      </PlatformLogo>
    ),
    background: '#F5F5F5',
    description: 'Track your eBay purchases in real-time. eBay connects millions of buyers and sellers worldwide. Once shipped, use Parceler to follow your parcel from the seller\'s door to yours with live status updates.',
    url: '#',
  },
  {
    id: 'amazon',
    name: 'Amazon Order Tracking',
    logo: (
      <PlatformLogo bg="#FF6600">
        <text x={24} y={33} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={11} fill="white">Amazon</text>
      </PlatformLogo>
    ),
    background: '#FF6600',
    description: 'Track Amazon shipments across carriers like UPS, FedEx, USPS, and Amazon Logistics. Get unified updates for all your Amazon orders without switching between apps or websites.',
    url: '#',
  },
  {
    id: 'shopee',
    name: 'Shopee Order Tracking',
    logo: (
      <PlatformLogo bg="#EE4D2D">
        <text x={24} y={31} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={11} fill="white">Shopee</text>
      </PlatformLogo>
    ),
    background: '#EE4D2D',
    description: 'Stay on top of your Shopee orders across Southeast Asia. Shopee is one of Asia\'s largest eCommerce platforms. Track your parcels end-to-end with accurate status updates through Parceler.',
    url: '#',
  },
  {
    id: 'meesho',
    name: 'Meesho Order Tracking',
    logo: (
      <PlatformLogo bg="#FF4747">
        <text x={24} y={33} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={11} fill="white">Meesho</text>
      </PlatformLogo>
    ),
    background: '#FF4747',
    description: 'Track your Meesho orders shipped via Valmo, Delhivery, and other logistics partners. Meesho is India\'s fastest-growing social commerce platform — keep tabs on every shipment with Parceler.',
    url: '#',
  },
  {
    id: 'flipkart',
    name: 'Flipkart Order Tracking',
    logo: (
      <PlatformLogo bg="#F0F0F0">
        <text x={24} y={32} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={12} fill="#2874F0">Flipkart</text>
      </PlatformLogo>
    ),
    background: '#F0F0F0',
    description: 'Monitor Flipkart deliveries shipped via Ekart Logistics and partner carriers. India\'s largest homegrown marketplace — Parceler gives you a single place to watch all your Flipkart parcels move.',
    url: '#',
  },
  {
    id: 'aliexpress',
    name: 'AliExpress Order Tracking',
    logo: (
      <PlatformLogo bg="#FF6000">
        <text x={24} y={33} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={8} fill="white">AliExpress</text>
      </PlatformLogo>
    ),
    background: '#FF6000',
    description: 'Track AliExpress shipments from China to your doorstep via Cainiao, 4PX, YunExpress and more. AliExpress ships to 220+ countries — Parceler makes following your international order effortless.',
    url: '#',
  },
]
