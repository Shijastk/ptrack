'use client'

import type { ReactNode } from 'react'
import { FormatDetectorWidget } from '@/features/tools/widgets/FormatDetectorWidget'
import { TransitEstimatorWidget } from '@/features/tools/widgets/TransitEstimatorWidget'
import { DimensionalWeightWidget } from '@/features/tools/widgets/DimensionalWeightWidget'
import { CurrencyConverterWidget } from '@/features/tools/widgets/CurrencyConverterWidget'
import { CustomsDutyWidget } from '@/features/tools/widgets/CustomsDutyWidget'
import { HsCodeLookupWidget } from '@/features/tools/widgets/HsCodeLookupWidget'
import { ShippingCostWidget } from '@/features/tools/widgets/ShippingCostWidget'

// Maps a tool slug to its interactive client widget. Keeping the switch in a
// dedicated client component lets the page itself stay a static server component.
const WIDGETS: Record<string, () => ReactNode> = {
  'tracking-number-format-detector': FormatDetectorWidget,
  'transit-time-estimator': TransitEstimatorWidget,
  'dimensional-weight-calculator': DimensionalWeightWidget,
  'shipping-currency-converter': CurrencyConverterWidget,
  'customs-duty-calculator': CustomsDutyWidget,
  'hs-code-lookup': HsCodeLookupWidget,
  'shipping-cost-estimator': ShippingCostWidget,
}

export function ToolWidget({ slug }: { slug: string }) {
  const Widget = WIDGETS[slug]
  if (!Widget) return null
  return <Widget />
}
