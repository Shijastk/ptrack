import { Container } from '@/components/ui/Container'
import { LightningIcon, ClockIcon, GlobeIcon } from '@/components/ui/Icons'

export const transitTimeEstimatorFaq = [
  {
    question: 'Are these promises or estimates?',
    answer:
      'Estimates. Real delivery depends on the specific carrier, the weather, customs and how rural the address is. Treat the range as a planning guide, not a guarantee.',
  },
  {
    question: 'Why a range instead of a single date?',
    answer:
      'Because every leg of an international journey — pickup, line-haul, customs, last-mile — has its own variability. A range is the honest answer; a single date pretends to a precision the network cannot deliver.',
  },
  {
    question: 'Is customs included in the range?',
    answer:
      'A typical clearance window is built into international ranges. A flagged shipment held for inspection or duty assessment can easily run past the upper bound.',
  },
  {
    question: 'Do weekends count?',
    answer:
      'The ranges are business days. Weekends and public holidays don’t count as transit days, but they do delay first and last scans, which is why deliveries feel slower around long weekends.',
  },
  {
    question: 'Why is express so much faster?',
    answer:
      'Express buys you priority air freight, dedicated handling, and a fast customs lane. Economy services consolidate freight and often use sea or road for the long leg.',
  },
]

const TIERS = [
  {
    name: 'Express',
    icon: <LightningIcon className="h-5 w-5 text-orange" />,
    window: '2–5',
    blurb:
      'Prioritised air freight, dedicated handling, and the fastest customs lane available. You are paying for predictability as much as raw speed.',
    when: 'Urgent or time-sensitive orders.',
    accent: 'border-orange',
  },
  {
    name: 'Standard',
    icon: <ClockIcon className="h-5 w-5 text-navy" />,
    window: '5–12',
    blurb:
      'The everyday default — a balance of cost and speed. Most ecommerce parcels move in this band.',
    when: 'Most everyday parcels.',
    accent: 'border-navy',
  },
  {
    name: 'Economy',
    icon: <GlobeIcon className="h-5 w-5 text-muted" />,
    window: '10–30',
    blurb:
      'Consolidated freight, often ground or sea on the long leg. The cheapest tier — best when the recipient won’t notice an extra week.',
    when: 'Low-cost, non-urgent shipments.',
    accent: 'border-border',
  },
]

const FACTORS = [
  { weight: 'Lane', detail: 'Direct flights between major hubs are days faster than indirect routings.' },
  { weight: 'Service', detail: 'Express prioritises air; economy consolidates and often uses ground or sea.' },
  { weight: 'Customs', detail: 'A flagged shipment can sit for days; clear ones move through in hours.' },
  { weight: 'Address', detail: 'Rural and island addresses add last-mile time beyond the line-haul.' },
  { weight: 'Timing', detail: 'Weekends, holidays and peak seasons slow the entire network.' },
]

export function TransitTimeEstimatorBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Three variables decide how long a parcel takes: origin, destination, and service level. This
          estimator gives you a realistic business-day window across those three — the kind of figure you
          would quote a customer to set expectations, not a binding promise from any specific carrier.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Three speed tiers, side by side</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2">
                {t.icon}
                <span className="font-semibold text-navy">{t.name}</span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-navy">{t.window}</span>
                <span className="text-[13px] text-muted">business days</span>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-slate">{t.blurb}</p>
              <div className="mt-auto pt-4 text-[13px] text-muted">
                <span className="font-semibold text-navy">Best for:</span> {t.when}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-muted">
          Windows are typical international ranges. Domestic moves are usually faster than the lower bound.
        </p>
      </section>

      <section className="mt-12 rounded-2xl bg-orange-light/40 p-6 md:p-8">
        <h2 className="text-xl font-bold text-navy">Customs is the biggest variable</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          For cross-border parcels, customs decides whether you land at the lower or upper end of the
          range. Most shipments clear inside 24–48 hours, but a flag for duty assessment, inspection or
          missing paperwork can add three to five extra days — and there is no way to predict it from the
          outside.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          If a delivery date is critical, plan against the upper bound and tell the buyer that figure.
          You can always over-deliver; you cannot under-deliver and apologise.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">What pushes the range up or down</h2>
        <ul className="mt-5 flex flex-col gap-3">
          {FACTORS.map((f) => (
            <li
              key={f.weight}
              className="flex items-start gap-4 rounded-xl bg-white p-4"
            >
              <div className="w-24 shrink-0 text-[13px] font-semibold uppercase tracking-widest text-orange">
                {f.weight}
              </div>
              <p className="text-[14px] leading-relaxed text-slate">{f.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {transitTimeEstimatorFaq.map((item) => (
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
