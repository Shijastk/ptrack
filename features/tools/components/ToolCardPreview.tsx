import type { ReactNode } from 'react'

/* -------------------------------------------------------------------------- */
/*  Shared chrome                                                             */
/* -------------------------------------------------------------------------- */

function PreviewFrame({
  children,
  bg,
}: {
  children: ReactNode
  bg: string
}) {
  return (
    <div
      className={`relative h-48 overflow-hidden border-b border-border ${bg}`}
    >
      <div className="relative flex h-full items-center justify-center p-5">
        {children}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  1 — Tracking Number Format Detector                                       */
/* -------------------------------------------------------------------------- */

export function FormatDetectorPreview() {
  return (
    <PreviewFrame bg="bg-[#FFF4EC]">
      <div className="w-full max-w-[260px]">
        <div className="rounded-lg border border-border bg-white px-3 py-2.5 shadow-xs">
          <div className="text-[9px] font-semibold uppercase tracking-[0.12em] text-gray-500">
            Tracking number
          </div>
          <div className="mt-1 flex items-center gap-0.5 font-mono text-[13px] font-semibold text-navy">
            <span className="rounded-sm bg-orange-light px-1 py-0.5 text-orange">
              1Z
            </span>
            <span className="px-0.5">999AA1</span>
            <span className="rounded-sm bg-orange-light px-1 py-0.5 text-orange">
              0
            </span>
            <span className="px-0.5">123456784</span>
          </div>
        </div>

        <div className="mx-auto mt-2 h-4 w-px bg-gray-300" />

        <div className="flex items-center gap-2 rounded-lg border border-green/30 bg-green-bg px-3 py-2 shadow-xs">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green text-[10px] font-bold text-white">
            ✓
          </span>
          <div className="flex-1">
            <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-green">
              Carrier match
            </div>
            <div className="text-[12px] font-bold text-navy">UPS</div>
          </div>
          <div className="text-[10px] font-semibold text-gray-500">98%</div>
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */
/*  2 — Transit Time Estimator                                                */
/* -------------------------------------------------------------------------- */

export function TransitEstimatorPreview() {
  return (
    <PreviewFrame bg="bg-[#EEF2FB]">
      <div className="relative w-full max-w-[260px]">
        <svg
          viewBox="0 0 260 110"
          className="h-auto w-full"
          aria-hidden
        >
          {/* dotted arc */}
          <path
            d="M 30 80 Q 130 -10 230 80"
            fill="none"
            stroke="#F97316"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          {/* origin */}
          <circle cx="30" cy="80" r="6" fill="#1A1F36" />
          <circle cx="30" cy="80" r="11" fill="none" stroke="#1A1F36" strokeOpacity="0.2" />
          {/* destination */}
          <circle cx="230" cy="80" r="6" fill="#F97316" />
          <circle cx="230" cy="80" r="11" fill="none" stroke="#F97316" strokeOpacity="0.3" />
          {/* plane / package marker */}
          <g transform="translate(130 13)">
            <rect x="-12" y="-7" width="24" height="14" rx="3" fill="#fff" stroke="#E3E8EE" />
          </g>
        </svg>

        <div className="absolute left-0 top-[78px] -translate-y-1 text-[9px] font-bold tracking-[0.1em] text-navy">
          US
        </div>
        <div className="absolute right-0 top-[78px] -translate-y-1 text-[9px] font-bold tracking-[0.1em] text-orange">
          DE
        </div>

        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-navy shadow-xs ring-1 ring-border">
          ~6–8 days
        </div>

        <div className="mt-1 flex items-center justify-center gap-1.5">
          <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-gray-500 ring-1 ring-border">
            Economy
          </span>
          <span className="rounded-full bg-navy px-2 py-0.5 text-[9px] font-semibold text-white">
            Standard
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-gray-500 ring-1 ring-border">
            Express
          </span>
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */
/*  4 — Multi-Hop Route Estimator                                             */
/* -------------------------------------------------------------------------- */

export function MultiHopRoutePreview() {
  const stops = [
    { code: 'US', x: 18 },
    { code: 'DE', x: 95 },
    { code: 'IN', x: 175 },
    { code: 'SG', x: 240 },
  ]
  return (
    <PreviewFrame bg="bg-[#F5F0FA]">
      <div className="w-full max-w-[260px]">
        <svg viewBox="0 0 260 80" className="h-auto w-full" aria-hidden>
          <path
            d="M 18 50 Q 56 18 95 50 Q 135 82 175 50 Q 207 22 240 50"
            fill="none"
            stroke="#A855F7"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          {stops.map((s, i) => (
            <g key={s.code}>
              <circle
                cx={s.x}
                cy={50}
                r={7}
                fill={i === stops.length - 1 ? '#F97316' : '#1A1F36'}
              />
              <circle cx={s.x} cy={50} r={12} fill="none" stroke="#1A1F36" strokeOpacity="0.15" />
              <text
                x={s.x}
                y={73}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#1A1F36"
              >
                {s.code}
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-1 flex items-center justify-between gap-2 rounded-md border border-border bg-white px-2.5 py-1.5 text-[10px] font-semibold shadow-xs">
          <span className="text-gray-500">3 legs</span>
          <span className="text-navy">~15,200 km</span>
          <span className="text-orange">9–14 d</span>
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */
/*  5 — Dimensional Weight Calculator                                         */
/* -------------------------------------------------------------------------- */

export function DimensionalWeightPreview() {
  return (
    <PreviewFrame bg="bg-[#FFF1F1]">
      <div className="w-full max-w-[260px]">
        <div className="flex items-center justify-between">
          <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden>
            {/* Isometric box */}
            <polygon points="40,12 70,26 70,58 40,72 10,58 10,26" fill="#fff" stroke="#1A1F36" strokeWidth="1.4" />
            <polyline points="10,26 40,40 70,26" fill="none" stroke="#1A1F36" strokeWidth="1.4" />
            <line x1="40" y1="40" x2="40" y2="72" stroke="#1A1F36" strokeWidth="1.4" />
            {/* Dimension hints */}
            <text x="55" y="22" fontSize="8" fontWeight="700" fill="#F97316">L</text>
            <text x="22" y="22" fontSize="8" fontWeight="700" fill="#F97316">W</text>
            <text x="6"  y="48" fontSize="8" fontWeight="700" fill="#F97316">H</text>
          </svg>

          <div className="flex-1 pl-3">
            <div className="rounded-md border border-border bg-white px-2.5 py-1.5 text-[10px] shadow-xs">
              <div className="flex items-center justify-between text-gray-500">
                <span>Actual</span>
                <span className="font-mono text-navy">3.0 lb</span>
              </div>
              <div className="mt-0.5 flex items-center justify-between text-gray-500">
                <span>DIM</span>
                <span className="font-mono text-orange">5.2 lb</span>
              </div>
            </div>
            <div className="mt-1.5 rounded-md bg-orange px-2.5 py-1.5 text-center text-[11px] font-bold text-white shadow-xs">
              Billable: 5.2 lb
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5">
          {['UPS', 'FedEx', 'USPS', 'DHL'].map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                i === 0
                  ? 'bg-navy text-white'
                  : 'bg-white text-gray-500 ring-1 ring-border'
              }`}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */
/*  6 — Shipping Currency Converter                                           */
/* -------------------------------------------------------------------------- */

export function CurrencyConverterPreview() {
  return (
    <PreviewFrame bg="bg-[#E9F4FE]">
      <div className="w-full max-w-[240px] space-y-1.5">
        <div className="rounded-md border border-border bg-white px-3 py-2 shadow-xs">
          <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-gray-500">
            Amount
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-[16px] font-bold text-navy">100.00</span>
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold text-navy">
              USD
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center text-orange">
          <span className="text-[14px]">⇄</span>
        </div>

        <div className="rounded-md border border-orange/30 bg-orange-light px-3 py-2 shadow-xs">
          <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-orange">
            Converted
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-[16px] font-bold text-navy">92.41</span>
            <span className="rounded bg-orange px-1.5 py-0.5 text-[10px] font-bold text-white">
              EUR
            </span>
          </div>
        </div>

        <div className="text-center text-[9px] font-medium text-gray-500">
          1 USD = 0.9241 EUR · ECB rate
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */
/*  7 — Customs Duty Calculator                                               */
/* -------------------------------------------------------------------------- */

export function CustomsDutyPreview() {
  return (
    <PreviewFrame bg="bg-[#EFF6F1]">
      <div className="w-full max-w-[240px]">
        <div className="rounded-lg border border-border bg-white px-3 py-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-gray-500">
              Import estimate
            </span>
            <span className="rounded bg-navy px-1.5 py-0.5 text-[10px] font-bold text-white">
              UK
            </span>
          </div>

          <div className="mt-2 space-y-1 text-[10.5px]">
            <div className="flex items-center justify-between text-gray-500">
              <span>Item value</span>
              <span className="font-mono text-navy">$250.00</span>
            </div>
            <div className="flex items-center justify-between text-gray-500">
              <span>Duty · 12%</span>
              <span className="font-mono text-orange">$32.40</span>
            </div>
            <div className="flex items-center justify-between text-gray-500">
              <span>VAT · 20%</span>
              <span className="font-mono text-orange">$60.48</span>
            </div>
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-between rounded-md bg-orange px-3 py-2 text-[11px] font-bold text-white shadow-xs">
          <span>Landed cost</span>
          <span className="font-mono">$362.88</span>
        </div>
      </div>
    </PreviewFrame>
  )
}

/* -------------------------------------------------------------------------- */

export const TOOL_PREVIEWS: Record<string, () => ReactNode> = {
  'tracking-number-format-detector': FormatDetectorPreview,
  'transit-time-estimator': TransitEstimatorPreview,
  'multi-hop-route-estimator': MultiHopRoutePreview,
  'dimensional-weight-calculator': DimensionalWeightPreview,
  'shipping-currency-converter': CurrencyConverterPreview,
  'customs-duty-calculator': CustomsDutyPreview,
}
