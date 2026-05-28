'use client'

import type { ReactNode } from 'react'
import { FormatDetectorWidget } from '@/features/tools/widgets/FormatDetectorWidget'
import { TransitEstimatorWidget } from '@/features/tools/widgets/TransitEstimatorWidget'
import { MultiHopRouteWidget } from '@/features/tools/widgets/MultiHopRouteWidget'
import { DimensionalWeightWidget } from '@/features/tools/widgets/DimensionalWeightWidget'
import { CurrencyConverterWidget } from '@/features/tools/widgets/CurrencyConverterWidget'

// Maps a tool slug to its interactive client widget. Keeping the switch in a
// dedicated client component lets the page itself stay a static server component.
const WIDGETS: Record<string, () => ReactNode> = {
  'tracking-number-format-detector': FormatDetectorWidget,
  'transit-time-estimator': TransitEstimatorWidget,
  'multi-hop-route-estimator': MultiHopRouteWidget,
  'dimensional-weight-calculator': DimensionalWeightWidget,
  'shipping-currency-converter': CurrencyConverterWidget,
}

export function ToolWidget({ slug }: { slug: string }) {
  const Widget = WIDGETS[slug]
  if (!Widget) return null
  return <Widget />
}
