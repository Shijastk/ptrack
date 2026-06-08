import type { ReactNode } from 'react'
import {
  SearchIcon,
  GlobeIcon,
  BoxIcon,
  CreditCardIcon,
  ShoppingCartIcon,
  GridIcon,
  TruckIcon,
} from '@/components/ui/Icons'

export type ToolCategory =
  | 'checker'
  | 'estimator'
  | 'calculator'
  | 'converter'
  | 'lookup'

export interface ToolDef {
  /** URL slug under /tools/ */
  slug: string
  /** Display name + page H1 */
  name: string
  /** Short subtitle shown under the H1 */
  tagline: string
  /** Meta description + card description */
  description: string
  keywords: string[]
  category: ToolCategory
  /** Rendered in cards and the page hero */
  icon: ReactNode
}

const ICON_CLASS = 'h-5 w-5'

export const TOOLS: ToolDef[] = [
  {
    slug: 'tracking-number-format-detector',
    name: 'Tracking Number Detector',
    tagline:
      'Paste any tracking number — identify the carrier and validate the format in one step.',
    description:
      'Paste any tracking number to detect the likely shipping carrier and validate its format — length, prefix, and check digit — for UPS, FedEx, USPS, DHL, Royal Mail, China Post and more.',
    keywords: [
      'tracking number format',
      'identify carrier from tracking number',
      'what carrier is my tracking number',
      'tracking number detector',
      'tracking number checker',
      'validate tracking number',
    ],
    category: 'checker',
    icon: <SearchIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'transit-time-estimator',
    name: 'Transit Time Estimator',
    tagline: 'Estimate how many days a parcel takes between two countries.',
    description:
      'Estimate typical delivery times between any two countries or postcodes by shipping speed — based on real geographic distance, not a static table.',
    keywords: [
      'transit time estimator',
      'how long does shipping take',
      'international shipping time',
      'delivery time estimate',
    ],
    category: 'estimator',
    icon: <GlobeIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'dimensional-weight-calculator',
    name: 'Dimensional Weight Calculator',
    tagline: 'Find the billable weight UPS, FedEx, USPS or DHL will charge you.',
    description:
      'Enter length, width, height and actual weight to get the billable (dimensional) weight by carrier — UPS, FedEx, USPS, DHL — in both imperial and metric.',
    keywords: [
      'dimensional weight calculator',
      'DIM weight UPS FedEx',
      'billable weight calculator',
      'volumetric weight shipping',
    ],
    category: 'calculator',
    icon: <BoxIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'shipping-currency-converter',
    name: 'Shipping Currency Converter',
    tagline: 'Convert shipping costs and product prices between any two currencies.',
    description:
      'Convert any amount between major currencies using live European Central Bank reference rates. Useful for cross-border shipping quotes and reconciliations.',
    keywords: [
      'currency converter',
      'shipping cost currency converter',
      'live exchange rate',
      'international shipping currency',
    ],
    category: 'converter',
    icon: <CreditCardIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'customs-duty-calculator',
    name: 'Customs Duty Calculator',
    tagline:
      'Estimate import duty, VAT/GST and the total landed cost before you buy from abroad.',
    description:
      'Estimate the import duty, VAT or GST, and total landed cost of an international order by destination country and product category — so there are no surprise customs charges at delivery.',
    keywords: [
      'customs duty calculator',
      'import tax calculator',
      'import duty calculator',
      'landed cost calculator',
      'how much customs will i pay',
      'vat and duty on imports',
    ],
    category: 'calculator',
    icon: <ShoppingCartIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'hs-code-lookup',
    name: 'HS Code Lookup',
    tagline:
      'Find the international tariff (HS) code for any product before you ship or import.',
    description:
      'Search the harmonized tariff (HS) code for common products — apparel, electronics, footwear, food and more. The 6-digit codes are valid worldwide and let you estimate import duty accurately.',
    keywords: [
      'hs code lookup',
      'hs code finder',
      'harmonized system code',
      'tariff code lookup',
      'hts code',
      'commodity code',
      'hs code for clothing',
      'what is my hs code',
    ],
    category: 'lookup',
    icon: <GridIcon className={ICON_CLASS} strokeWidth={2} />,
  },
  {
    slug: 'shipping-cost-estimator',
    name: 'Shipping Cost Estimator',
    tagline:
      'Estimate what it costs to send a parcel between two countries by weight and speed.',
    description:
      'Get a quick shipping-cost estimate between any two countries based on parcel weight, distance and service level — economy, standard or express — to budget a shipment before you buy a label.',
    keywords: [
      'shipping calculator',
      'shipping cost calculator',
      'how much to ship a package',
      'international shipping cost',
      'parcel shipping estimate',
      'estimate shipping price',
    ],
    category: 'estimator',
    icon: <TruckIcon className={ICON_CLASS} strokeWidth={2} />,
  },
]

export const TOOL_BY_SLUG = new Map(TOOLS.map((tool) => [tool.slug, tool]))

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  checker: 'Checker',
  estimator: 'Estimator',
  calculator: 'Calculator',
  converter: 'Converter',
  lookup: 'Lookup',
}
