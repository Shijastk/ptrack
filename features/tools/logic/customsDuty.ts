// Customs duty / import tax estimator logic.
//
// IMPORTANT: this is an ESTIMATE for consumer guidance, not a customs ruling.
// Real charges depend on the exact HS commodity code, country-of-origin trade
// agreements, and the carrier's brokerage fees. Duty rates here are
// representative averages by product category; tax rates and de-minimis
// thresholds are per destination country (approximate USD equivalents).

export interface DutyCountry {
  code: string
  name: string
  /** Label for the consumption tax in this country (VAT / GST / etc.). */
  taxLabel: string
  /** Consumption-tax rate as a fraction, e.g. 0.20 for 20%. */
  taxRate: number
  /** Customs value at/under which no DUTY is charged (USD). */
  dutyDeMinimisUsd: number
  /** Customs value at/under which no TAX is charged (USD). */
  taxDeMinimisUsd: number
  /** Whether shipping cost is included in the dutiable/taxable base (CIF). */
  taxShipping: boolean
}

export interface DutyCategory {
  id: string
  label: string
  /** Representative import-duty rate as a fraction. Varies by HS code/country. */
  dutyRate: number
}

// Approximate, consumer-facing figures. Kept deliberately simple and labelled
// as estimates on the page.
export const DUTY_COUNTRIES: DutyCountry[] = [
  { code: 'US', name: 'United States', taxLabel: 'Sales tax', taxRate: 0, dutyDeMinimisUsd: 800, taxDeMinimisUsd: 800, taxShipping: false },
  { code: 'GB', name: 'United Kingdom', taxLabel: 'VAT', taxRate: 0.2, dutyDeMinimisUsd: 170, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'DE', name: 'Germany', taxLabel: 'VAT', taxRate: 0.19, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'FR', name: 'France', taxLabel: 'VAT', taxRate: 0.2, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'IT', name: 'Italy', taxLabel: 'VAT', taxRate: 0.22, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'ES', name: 'Spain', taxLabel: 'VAT', taxRate: 0.21, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'NL', name: 'Netherlands', taxLabel: 'VAT', taxRate: 0.21, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'IE', name: 'Ireland', taxLabel: 'VAT', taxRate: 0.23, dutyDeMinimisUsd: 165, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'CA', name: 'Canada', taxLabel: 'GST', taxRate: 0.05, dutyDeMinimisUsd: 150, taxDeMinimisUsd: 15, taxShipping: true },
  { code: 'AU', name: 'Australia', taxLabel: 'GST', taxRate: 0.1, dutyDeMinimisUsd: 1000, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'NZ', name: 'New Zealand', taxLabel: 'GST', taxRate: 0.15, dutyDeMinimisUsd: 700, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'IN', name: 'India', taxLabel: 'IGST', taxRate: 0.18, dutyDeMinimisUsd: 0, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'SG', name: 'Singapore', taxLabel: 'GST', taxRate: 0.09, dutyDeMinimisUsd: 320, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'JP', name: 'Japan', taxLabel: 'Consumption tax', taxRate: 0.1, dutyDeMinimisUsd: 67, taxDeMinimisUsd: 67, taxShipping: true },
  { code: 'AE', name: 'United Arab Emirates', taxLabel: 'VAT', taxRate: 0.05, dutyDeMinimisUsd: 270, taxDeMinimisUsd: 270, taxShipping: true },
  { code: 'SA', name: 'Saudi Arabia', taxLabel: 'VAT', taxRate: 0.15, dutyDeMinimisUsd: 70, taxDeMinimisUsd: 70, taxShipping: true },
  { code: 'MX', name: 'Mexico', taxLabel: 'IVA', taxRate: 0.16, dutyDeMinimisUsd: 50, taxDeMinimisUsd: 50, taxShipping: true },
  { code: 'BR', name: 'Brazil', taxLabel: 'ICMS', taxRate: 0.17, dutyDeMinimisUsd: 0, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'ZA', name: 'South Africa', taxLabel: 'VAT', taxRate: 0.15, dutyDeMinimisUsd: 0, taxDeMinimisUsd: 0, taxShipping: true },
  { code: 'CN', name: 'China', taxLabel: 'VAT', taxRate: 0.13, dutyDeMinimisUsd: 7, taxDeMinimisUsd: 7, taxShipping: true },
]

export const DUTY_CATEGORIES: DutyCategory[] = [
  { id: 'general', label: 'General merchandise', dutyRate: 0.05 },
  { id: 'clothing', label: 'Clothing & apparel', dutyRate: 0.12 },
  { id: 'footwear', label: 'Footwear', dutyRate: 0.16 },
  { id: 'electronics', label: 'Electronics & gadgets', dutyRate: 0.02 },
  { id: 'phones-computers', label: 'Phones & computers', dutyRate: 0 },
  { id: 'books-media', label: 'Books & media', dutyRate: 0 },
  { id: 'toys', label: 'Toys & games', dutyRate: 0 },
  { id: 'jewelry-watches', label: 'Jewelry & watches', dutyRate: 0.05 },
  { id: 'cosmetics', label: 'Cosmetics & beauty', dutyRate: 0.06 },
  { id: 'home-kitchen', label: 'Home & kitchen', dutyRate: 0.06 },
  { id: 'furniture', label: 'Furniture', dutyRate: 0.05 },
  { id: 'bags-luggage', label: 'Bags & luggage', dutyRate: 0.1 },
  { id: 'sports', label: 'Sports & outdoor', dutyRate: 0.05 },
  { id: 'auto-parts', label: 'Auto parts', dutyRate: 0.04 },
  { id: 'food-supplements', label: 'Food & supplements', dutyRate: 0.08 },
]

export const DUTY_COUNTRY_BY_CODE = new Map(
  DUTY_COUNTRIES.map((c) => [c.code, c]),
)
export const DUTY_CATEGORY_BY_ID = new Map(
  DUTY_CATEGORIES.map((c) => [c.id, c]),
)

export interface LandedCostInput {
  itemValue: number
  shipping: number
  countryCode: string
  categoryId: string
}

export interface LandedCostResult {
  itemValue: number
  shipping: number
  /** Base used for duty/tax (item value, plus shipping where applicable). */
  dutyableValue: number
  duty: number
  dutyRate: number
  tax: number
  taxRate: number
  taxLabel: string
  totalCharges: number
  landedCost: number
  /** True when the value is under the duty de-minimis (no duty due). */
  dutyExempt: boolean
  /** True when the value is under the tax de-minimis (no tax due). */
  taxExempt: boolean
  /** Total charges as a fraction of the item value. */
  effectiveRate: number
}

/**
 * Estimate the import duty, consumption tax and total landed cost for a parcel.
 * Returns null when inputs are invalid (non-positive value, unknown country/
 * category).
 */
export function estimateLandedCost(
  input: LandedCostInput,
): LandedCostResult | null {
  const country = DUTY_COUNTRY_BY_CODE.get(input.countryCode)
  const category = DUTY_CATEGORY_BY_ID.get(input.categoryId)
  if (!country || !category) return null

  const itemValue = Number(input.itemValue)
  const shipping = Number(input.shipping)
  if (!Number.isFinite(itemValue) || itemValue <= 0) return null
  if (!Number.isFinite(shipping) || shipping < 0) return null

  const dutyableValue =
    itemValue + (country.taxShipping ? shipping : 0)

  const dutyExempt = dutyableValue <= country.dutyDeMinimisUsd
  const taxExempt = dutyableValue <= country.taxDeMinimisUsd

  const duty = dutyExempt ? 0 : category.dutyRate * dutyableValue
  // Consumption tax is charged on the dutiable value PLUS the duty.
  const tax = taxExempt ? 0 : country.taxRate * (dutyableValue + duty)

  const totalCharges = duty + tax
  const landedCost = itemValue + shipping + totalCharges

  return {
    itemValue,
    shipping,
    dutyableValue,
    duty,
    dutyRate: category.dutyRate,
    tax,
    taxRate: country.taxRate,
    taxLabel: country.taxLabel,
    totalCharges,
    landedCost,
    dutyExempt,
    taxExempt,
    effectiveRate: totalCharges / itemValue,
  }
}
