'use client'

import { useReportWebVitals } from 'next/web-vitals'

const RATING_COLORS: Record<string, string> = {
  good: '#16a34a',
  'needs-improvement': '#d97706',
  poor: '#dc2626',
}

// Logs Core Web Vitals to the console with a color-coded rating. Mounted only in
// development; production telemetry is handled by the analytics scripts in the
// root layout.
export function WebVitals() {
  useReportWebVitals((metric) => {
    const color = RATING_COLORS[metric.rating] ?? '#64748b'
    console.log(
      `%c${metric.name} %c${Math.round(metric.value)} %c${metric.rating}`,
      'font-weight:bold',
      'font-weight:normal',
      `color:${color};font-weight:bold`,
    )
  })

  return null
}
