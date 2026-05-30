import { Container } from '@/components/ui/Container'
import { ArrowRightIcon, MapPinIcon } from '@/components/ui/Icons'

export const multiHopRouteEstimatorFaq = [
  {
    question: 'How is each leg calculated?',
    answer:
      'Great-circle distance between the country centroids of each adjacent pair, divided by a service-tier average daily speed, plus a small per-leg handling buffer for the hand-off.',
  },
  {
    question: 'Does the total include time held at hubs?',
    answer:
      'No. The result is leg-by-leg transit only. Sortation, customs clearance and consolidation cut-offs are not modelled — add a day or two per intermediate stop if you need an operational estimate.',
  },
  {
    question: 'How many stops can I model?',
    answer:
      'Up to eight. Most real routes run three to five — origin, one or two consolidation hubs, then destination.',
  },
  {
    question: 'Why doesn’t adding more hops always add days?',
    answer:
      'Because the individual legs get shorter. A direct flight and a two-hop routing through a closer hub can cover similar total distance; the cost of extra hops is the per-leg handling buffer, not raw distance.',
  },
  {
    question: 'I need postcode-level accuracy. Can this do that?',
    answer:
      'No — this tool works at country granularity for clarity across long international routes. For a single-leg postcode-to-postcode estimate, use the Transit Time Estimator.',
  },
]

const PATTERNS = [
  {
    title: 'Cross-border ecommerce',
    chain: ['Factory', 'Forwarder', 'Import hub', 'Last-mile'],
    note: 'The classic dropshipping route. The import hub is usually the slowest leg.',
  },
  {
    title: 'Returns consolidation',
    chain: ['Customer', 'Regional return centre', 'Main warehouse'],
    note: 'Returns batch up at regional centres before back-haul to the main DC.',
  },
  {
    title: 'B2B distribution',
    chain: ['Port of entry', 'DC', 'Store / customer'],
    note: 'Container off-load → cross-dock → forward distribution.',
  },
  {
    title: 'Air + road combo',
    chain: ['Origin', 'Air hub', 'Road network', 'Delivery'],
    note: 'Long leg by air, regional leg by road. Common in trans-continental moves.',
  },
]

const STOPS = [
  { role: 'Origin', purpose: 'First-mile collection', dwell: '< 1 day' },
  { role: 'Consolidator', purpose: 'Aggregation and export documentation', dwell: '1–3 days' },
  { role: 'Import hub', purpose: 'Customs clearance and cross-dock', dwell: '1–4 days' },
  { role: 'Distribution centre', purpose: 'Sort to last-mile carrier', dwell: '< 1 day' },
  { role: 'Last-mile depot', purpose: 'Final delivery routing', dwell: '< 1 day' },
]

export function MultiHopRouteEstimatorBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Real shipments rarely travel in a straight line. A parcel from a Chinese factory to a UK buyer
          might pass through a Hong Kong consolidator, a German import hub and a UK last-mile carrier
          before it reaches the door. Modelling those legs separately surfaces where time actually goes —
          and which single leg is worth upgrading instead of paying for express end-to-end.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Common route patterns</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          Most real multi-hop shipments fit one of four templates.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {PATTERNS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl bg-white p-5"
            >
              <div className="font-semibold text-navy">{p.title}</div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {p.chain.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-[12px] font-medium text-navy">
                      {step}
                    </span>
                    {i < p.chain.length - 1 && (
                      <ArrowRightIcon className="h-3.5 w-3.5 text-muted" />
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">What each stop does</h2>
        <div className="mt-5 flex flex-col">
          {STOPS.map((s, i) => (
            <div key={s.role} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-orange bg-white text-orange">
                  <MapPinIcon className="h-4 w-4" />
                </div>
                {i < STOPS.length - 1 && (
                  <div className="my-1 w-[2px] flex-1 bg-orange/30" />
                )}
              </div>
              <div className="flex-1 pb-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-semibold text-navy">{s.role}</div>
                  <div className="rounded-full bg-orange-light px-2.5 py-0.5 text-[11px] font-medium text-orange">
                    {s.dwell}
                  </div>
                </div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate">{s.purpose}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6">
          <div className="text-[12px] font-semibold uppercase tracking-widest text-green-700">
            What the estimate covers
          </div>
          <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-slate">
            <li>• Great-circle distance for each leg</li>
            <li>• Tier-specific average daily speed</li>
            <li>• Per-leg handling buffer for the hand-off</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-6">
          <div className="text-[12px] font-semibold uppercase tracking-widest text-orange">
            What it does not cover
          </div>
          <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-slate">
            <li>• Time held for hub sortation</li>
            <li>• Customs clearance delays</li>
            <li>• Consolidation cut-off windows</li>
            <li>• Scheduled departure gaps</li>
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {multiHopRouteEstimatorFaq.map((item) => (
            <div key={item.question} className="border-b border-border pb-5 last:border-0">
              <dt className="font-semibold text-navy">{item.question}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-slate">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  )
}
