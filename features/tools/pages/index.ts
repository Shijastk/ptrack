import type { ComponentType } from 'react'
import {
  TrackingNumberFormatDetectorBody,
  trackingNumberFormatDetectorFaq,
} from './trackingNumberFormatDetector'
import {
  TransitTimeEstimatorBody,
  transitTimeEstimatorFaq,
} from './transitTimeEstimator'
import {
  MultiHopRouteEstimatorBody,
  multiHopRouteEstimatorFaq,
} from './multiHopRouteEstimator'
import {
  DimensionalWeightCalculatorBody,
  dimensionalWeightCalculatorFaq,
} from './dimensionalWeightCalculator'
import {
  ShippingCurrencyConverterBody,
  shippingCurrencyConverterFaq,
} from './shippingCurrencyConverter'
import {
  CustomsDutyCalculatorBody,
  customsDutyCalculatorFaq,
} from './customsDutyCalculator'

export interface ToolPageEntry {
  Body: ComponentType
  faq: { question: string; answer: string }[]
}

export const TOOL_PAGES: Record<string, ToolPageEntry> = {
  'tracking-number-format-detector': {
    Body: TrackingNumberFormatDetectorBody,
    faq: trackingNumberFormatDetectorFaq,
  },
  'transit-time-estimator': {
    Body: TransitTimeEstimatorBody,
    faq: transitTimeEstimatorFaq,
  },
  'multi-hop-route-estimator': {
    Body: MultiHopRouteEstimatorBody,
    faq: multiHopRouteEstimatorFaq,
  },
  'dimensional-weight-calculator': {
    Body: DimensionalWeightCalculatorBody,
    faq: dimensionalWeightCalculatorFaq,
  },
  'shipping-currency-converter': {
    Body: ShippingCurrencyConverterBody,
    faq: shippingCurrencyConverterFaq,
  },
  'customs-duty-calculator': {
    Body: CustomsDutyCalculatorBody,
    faq: customsDutyCalculatorFaq,
  },
}
