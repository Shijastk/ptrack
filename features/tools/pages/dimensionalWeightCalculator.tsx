import { Container } from '@/components/ui/Container'
import { BoxIcon } from '@/components/ui/Icons'

export const dimensionalWeightCalculatorFaq = [
  {
    question: 'What exactly is dimensional weight?',
    answer:
      'A pricing weight derived from volume. Carriers charge on whichever is greater — actual weight or dimensional weight — so a light, bulky box doesn’t fill cargo space at a discount.',
  },
  {
    question: 'How is it calculated?',
    answer:
      'Multiply length × width × height in your chosen unit, then divide by the carrier’s divisor. For UPS, FedEx and DHL Express that’s 139 (in³/lb) or 5,000 (cm³/kg). USPS uses 166 / 6,000.',
  },
  {
    question: 'Is dimensional weight the same as billable weight?',
    answer:
      'No. Dimensional weight is one of the two candidates. Billable weight is whichever of actual weight or dimensional weight is greater — that is what you pay on.',
  },
  {
    question: 'Why is my carrier charging more than the scale weight?',
    answer:
      'Because dimensional weight came out higher. Your parcel is large relative to its actual weight, so the carrier is billing on its volume instead.',
  },
  {
    question: 'Do the divisors ever change?',
    answer:
      'Yes — carriers update them every year or two, and contract customers often have softer numbers in their rate cards. The figures here are the current published retail rates; always cross-check your own carrier agreement.',
  },
]

const CARRIERS = [
  { name: 'UPS', imperial: '139', metric: '5,000', note: 'Retail rate, domestic and international.' },
  { name: 'FedEx', imperial: '139', metric: '5,000', note: 'Retail rate, domestic and international.' },
  { name: 'USPS', imperial: '166', metric: '6,000', note: 'Applied only on parcels > 1 cu ft.' },
  { name: 'DHL Express', imperial: '139', metric: '5,000', note: 'International standard.' },
]

const SAVINGS = [
  { tip: 'Right-size your boxes', why: 'Volume is the only input you fully control. A smaller box drops dim weight one-for-one.' },
  { tip: 'Remove void fill where safe', why: 'Air weighs nothing — but dimensions do. Tighter packs ship cheaper.' },
  { tip: 'Use mailers for small flat items', why: 'Many DIM rules don’t apply or are looser for envelopes and mailers.' },
  { tip: 'Negotiate a softer divisor', why: 'Volume shippers can often pull divisors from 139 down to 166 or 194 in contract.' },
  { tip: 'Audit shipments quarterly', why: 'DIM creep is one of the most common hidden costs in shipping budgets.' },
]

export function DimensionalWeightCalculatorBody() {
  return (
    <Container size="md" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Carriers don’t just charge by weight — they charge by whichever is greater, the actual weight
          or the dimensional weight derived from the box size. A large, light parcel can cost as much as
          a small, heavy one. This page explains the formula, lists the published divisors, and shows
          where the savings actually come from.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">The formula, in one line</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-navy p-6 text-white md:p-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[15px] md:text-[17px]">
            <span className="rounded-md bg-white/10 px-3 py-2">L</span>
            <span className="text-orange">×</span>
            <span className="rounded-md bg-white/10 px-3 py-2">W</span>
            <span className="text-orange">×</span>
            <span className="rounded-md bg-white/10 px-3 py-2">H</span>
            <span className="px-1 text-2xl text-orange">÷</span>
            <span className="rounded-md bg-orange px-3 py-2 text-navy">divisor</span>
            <span className="text-orange">=</span>
            <span className="rounded-md bg-white/10 px-3 py-2">dim weight</span>
          </div>
          <p className="mt-5 text-[13px] leading-relaxed text-white/70">
            Then: <span className="text-white">billable weight = max(actual, dim)</span>. The divisor
            encodes how aggressively the carrier penalises low-density shipments.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Published divisors, by carrier</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {CARRIERS.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-navy">{c.name}</span>
                <BoxIcon className="h-4 w-4 text-orange" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="text-[11px] uppercase tracking-widest text-muted">in³ / lb</div>
                  <div className="mt-1 text-2xl font-bold text-navy">{c.imperial}</div>
                </div>
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="text-[11px] uppercase tracking-widest text-muted">cm³ / kg</div>
                  <div className="mt-1 text-2xl font-bold text-navy">{c.metric}</div>
                </div>
              </div>
              <p className="mt-3 text-[13px] text-muted">{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Five ways to ship lighter on the invoice</h2>
        <ol className="mt-5 flex flex-col gap-3 counter-reset">
          {SAVINGS.map((s, i) => (
            <li
              key={s.tip}
              className="flex gap-4 rounded-xl bg-white p-4"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-light text-[13px] font-bold text-orange">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-navy">{s.tip}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate">{s.why}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-2xl bg-gray-50 p-6">
        <h2 className="text-lg font-bold text-navy">When DIM doesn’t apply</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          Most domestic USPS services skip DIM for parcels under one cubic foot. Flat-rate options charge
          by category, not weight. Some freight services use density-based dim-factoring rather than
          per-package DIM. When the math gets close to the threshold, run a real carrier rate quote on
          the exact dimensions — this calculator gives you the formula, not a contract price.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {dimensionalWeightCalculatorFaq.map((item) => (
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
