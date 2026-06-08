import { Container } from '@/components/ui/Container'

export const shippingCostEstimatorFaq = [
  {
    question: 'How accurate is this shipping cost estimate?',
    answer:
      'Treat it as a budgeting range, not a quote. It models the way carriers price — a base handling fee plus a per-kilo rate that rises with distance and speed — so the numbers move realistically when you change the inputs. The actual price still depends on the specific carrier, surcharges and any account discount, so confirm with the carrier before you ship.',
  },
  {
    question: 'Why is shipping priced by weight AND size?',
    answer:
      'Carriers bill the greater of the actual weight and the “dimensional” (volumetric) weight, because a big, light box takes up space a heavy small one doesn’t. A pillow can cost as much to ship as a dumbbell. For bulky parcels, work out the volumetric weight first with our dimensional weight calculator and use that figure here.',
  },
  {
    question: 'What makes international shipping so expensive?',
    answer:
      'Distance sets the zone, and each zone has a higher base fee and per-kilo rate. On top of that, cross-border parcels pick up fuel surcharges, customs clearance handling, and sometimes remote-area fees. Duty and tax are charged separately on the goods — estimate those with the customs duty calculator.',
  },
  {
    question: 'How can I pay less to ship a parcel?',
    answer:
      'Reduce the billable weight (smaller box, lighter packaging), choose a slower service if it isn’t urgent, compare two or three carriers for your lane, and consolidate multiple items into one shipment. For regular volume, a business account or a multi-carrier platform usually beats walk-up retail rates.',
  },
  {
    question: 'Does the estimate include customs duty and tax?',
    answer:
      'No — this is the carriage cost only. Import duty and VAT/GST are levied by the destination country on the value of the goods, not the shipping. Use the customs duty calculator to estimate those and get your total landed cost.',
  },
]

const FACTORS = [
  {
    title: 'Distance / zone',
    body: 'The further the parcel travels, the higher the base fee and per-kilo rate. Domestic, regional and intercontinental lanes are priced very differently.',
  },
  {
    title: 'Billable weight',
    body: 'The greater of actual weight and volumetric (size-based) weight. A large light box is billed on its size, not what the scale says.',
  },
  {
    title: 'Service speed',
    body: 'Express air costs far more than economy ground or surface mail. Speed is often the single biggest lever on price.',
  },
  {
    title: 'Surcharges',
    body: 'Fuel, remote-area delivery, residential, and customs handling fees stack on top — they’re why a quote can exceed the base rate.',
  },
]

export function ShippingCostEstimatorBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Before you buy a label or commit to a cross-border order, it helps to
          know roughly what shipping will cost. This estimator gives a quick{' '}
          <strong>budgeting range</strong> for sending a parcel between two
          countries, based on the distance, the parcel weight and how fast you
          want it to arrive — the same levers every carrier uses to build a rate.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">What drives the price</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {FACTORS.map((f, i) => (
            <li key={f.title} className="flex gap-4 rounded-xl bg-white p-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-light text-[13px] font-bold text-orange">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-navy">{f.title}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate">{f.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-2xl bg-navy p-6 text-white md:p-8">
        <h2 className="text-lg font-bold">The rate, in one line</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[14px] md:text-[15px]">
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">cost</span>
          <span className="text-orange">=</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">(base&nbsp;fee + per-kg × weight)</span>
          <span className="text-orange">×</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">speed</span>
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-white/70">
          The base fee and per-kilo rate both climb with distance, which is why
          the same parcel costs a few dollars across town and far more across an
          ocean. Surcharges then sit on top of this — so a real quote is usually
          at or above the upper end of the range.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Shipping cost vs. landed cost</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          This tool estimates the <strong>carriage</strong> — what the courier
          charges to move the box. If you’re buying from abroad, the parcel can
          also attract <strong>import duty and tax</strong> at the border, which
          are charged on the value of the goods, not the shipping. Add those with
          the customs duty calculator to see the true cost of getting an item to
          your door.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {shippingCostEstimatorFaq.map((item) => (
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
