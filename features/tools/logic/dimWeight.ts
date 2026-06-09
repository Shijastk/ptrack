// Dimensional ("DIM") weight: most carriers charge based on whichever is greater
// between actual weight and a volumetric weight derived from package size.
//
// Imperial: dim lb = L × W × H (in inches) ÷ divisor (in³/lb)
// Metric:   dim kg = L × W × H (in cm)     ÷ divisor (cm³/kg)
//
// Only carriers that publish a distinct DIM divisor are listed. Everything else
// either reuses the international 5000 cm³/kg (139 in³/lb) standard or doesn't
// apply DIM weight on its standard parcel tiers — for those, use "Custom" and
// enter your contracted divisor.

export type Unit = 'imperial' | 'metric'

export interface CarrierDef {
  id: string
  name: string
  category: 'express' | 'postal' | 'regional' | 'custom'
  imperial: number
  metric: number
  /** Published reference for the value (carrier help page or rate card). */
  source: string
  /** Optional small note shown under the dropdown when this carrier is picked. */
  note?: string
}

// Numbers below come from each carrier's published help page / rate card.
// Contract customers often have a different (usually smaller, less punitive)
// divisor — always confirm against your own agreement.
export const CARRIERS: CarrierDef[] = [
  // ── Global express (most use the international 139 / 5000 standard) ──
  {
    id: 'ups',
    name: 'UPS',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight.page',
  },
  {
    id: 'fedex',
    name: 'FedEx',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.fedex.com/en-us/shipping/dim-weight.html',
  },
  {
    id: 'dhl-express',
    name: 'DHL Express',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.dhl.com/en/express/shipping/shipping_advice/volumetric_weight_express.html',
  },
  {
    id: 'tnt',
    name: 'TNT (FedEx)',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.tnt.com/express/en_gb/site/shipping-tools/volumetric-weight.html',
    note: 'TNT is now operated as part of FedEx — same divisor.',
  },
  {
    id: 'aramex',
    name: 'Aramex',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.aramex.com/solutions-services/business/shipping-solutions',
  },
  {
    id: 'sf-express',
    name: 'SF Express',
    category: 'express',
    imperial: 139,
    metric: 5000,
    source: 'https://www.sf-express.com/',
  },

  // ── National posts / postal services ──
  {
    id: 'usps',
    name: 'USPS',
    category: 'postal',
    imperial: 166,
    metric: 6000,
    source: 'https://pe.usps.com/text/dmm300/153.htm',
    note: 'Only applied to parcels larger than 1 cu ft (1728 in³) on most domestic services.',
  },
  {
    id: 'royal-mail',
    name: 'Royal Mail',
    category: 'postal',
    imperial: 139,
    metric: 5000,
    source: 'https://www.royalmail.com/business/help-and-support/volumetric-pricing',
    note: 'Volumetric pricing applies on Tracked 24/48 and Parcelforce when size > 4 kg-equivalent.',
  },
  {
    id: 'canada-post',
    name: 'Canada Post',
    category: 'postal',
    imperial: 166,
    metric: 6000,
    source: 'https://www.canadapost-postescanada.ca/cpc/en/support/articles/calculating-dimensional-weight/dimensional-weight.page',
  },
  {
    id: 'australia-post',
    name: 'Australia Post (Cubic)',
    category: 'postal',
    imperial: 111,
    metric: 4000,
    source: 'https://auspost.com.au/business/shipping/parcels-and-mailing/cubic-weight',
    note: 'Cubic-weight services use 250 kg/m³ (≈ 4000 cm³/kg).',
  },
  {
    id: 'japan-post',
    name: 'Japan Post (EMS)',
    category: 'postal',
    imperial: 166,
    metric: 6000,
    source: 'https://www.post.japanpost.jp/int/ems/index_en.html',
  },
  {
    id: 'india-post',
    name: 'India Post (Speed Post)',
    category: 'postal',
    imperial: 139,
    metric: 5000,
    source: 'https://www.indiapost.gov.in/',
  },
  {
    id: 'china-post',
    name: 'China Post (EMS)',
    category: 'postal',
    imperial: 166,
    metric: 6000,
    source: 'http://www.ems.com.cn/',
  },

  // ── Regional / parcel networks ──
  {
    id: 'dpd',
    name: 'DPD',
    category: 'regional',
    imperial: 139,
    metric: 5000,
    source: 'https://www.dpd.com/group/en/our-services/parcel-services/',
  },
  {
    id: 'gls',
    name: 'GLS',
    category: 'regional',
    imperial: 139,
    metric: 5000,
    source: 'https://gls-group.com/',
  },
  {
    id: 'purolator',
    name: 'Purolator',
    category: 'regional',
    imperial: 166,
    metric: 6000,
    source: 'https://www.purolator.com/en/shipping/dimensional-weight',
  },
  {
    id: 'evri',
    name: 'Evri (Hermes)',
    category: 'regional',
    imperial: 139,
    metric: 5000,
    source: 'https://business.evri.com/our-services',
  },
  {
    id: 'yodel',
    name: 'Yodel',
    category: 'regional',
    imperial: 139,
    metric: 5000,
    source: 'https://www.yodel.co.uk/business',
  },

  // ── Custom — for any carrier whose divisor isn't listed ──
  {
    id: 'custom',
    name: 'Custom — enter your own',
    category: 'custom',
    imperial: 139,
    metric: 5000,
    source: '',
    note: 'Enter the divisor from your own carrier rate card.',
  },
]

export const CARRIER_BY_ID = new Map(CARRIERS.map((c) => [c.id, c]))

export const CARRIER_CATEGORY_LABELS: Record<CarrierDef['category'], string> = {
  express: 'Global express',
  postal: 'National post',
  regional: 'Regional / parcel',
  custom: 'Custom',
}

export interface DimResult {
  /** The volumetric weight derived from dimensions. */
  dimWeight: number
  /** The actual entered weight (echoed for convenience). */
  actualWeight: number
  /** Whichever is greater — what the carrier will bill on. */
  billableWeight: number
  /** Unit suffix for display. */
  weightUnit: 'lb' | 'kg'
  /** Volume in cu in or cu cm. */
  volume: number
  /** The divisor used. */
  divisor: number
}

export function calculateDimWeight(
  length: number,
  width: number,
  height: number,
  actualWeight: number,
  divisor: number,
  unit: Unit,
): DimResult | null {
  if (![length, width, height, actualWeight, divisor].every((v) => Number.isFinite(v) && v > 0)) {
    return null
  }
  const volume = length * width * height
  const dimWeight = volume / divisor
  return {
    dimWeight,
    actualWeight,
    billableWeight: Math.max(dimWeight, actualWeight),
    weightUnit: unit === 'imperial' ? 'lb' : 'kg',
    volume,
    divisor,
  }
}

export const UNIT_LABELS: Record<Unit, { length: string; weight: string }> = {
  imperial: { length: 'in', weight: 'lb' },
  metric: { length: 'cm', weight: 'kg' },
}
