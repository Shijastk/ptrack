import { Container } from '@/components/ui/Container'

export const customsDutyCalculatorFaq = [
  {
    question: 'What is import duty and how is it different from VAT?',
    answer:
      'Import duty (or customs duty) is a tax on the goods themselves, set by the destination country and usually based on the product’s commodity (HS) code. VAT, GST or sales tax is a separate consumption tax charged on the value of the goods plus the duty plus, in most countries, the shipping. You can owe both on the same parcel.',
  },
  {
    question: 'What is a de-minimis threshold?',
    answer:
      'It’s the value below which a country waives duty (and sometimes tax) on an imported parcel. For example the US has an $800 duty de-minimis, the EU around €150 for duty, and the UK £135. Many countries still charge VAT/GST below the duty threshold — this calculator accounts for both separately.',
  },
  {
    question: 'Is the calculator exact?',
    answer:
      'No — it’s a close estimate for planning. Real duty depends on the exact HS commodity code, the country of origin and any trade agreement, and carriers add their own customs-clearance or disbursement fee. Use it to budget, then confirm with the carrier or a customs broker for a precise figure.',
  },
  {
    question: 'Is duty charged on the shipping cost too?',
    answer:
      'In most countries the taxable base is CIF — the cost of the goods plus insurance and freight — so shipping is included when calculating duty and tax. The US is a notable exception, which is reflected here.',
  },
  {
    question: 'Who pays the import duty — me or the sender?',
    answer:
      'By default the receiver (importer) pays duty and tax, usually collected by the carrier before delivery (DDU/DAP). If the seller ships “delivered duty paid” (DDP), they’ve prepaid it. Check the shipping terms at checkout.',
  },
  {
    question: 'How can I avoid surprise customs charges?',
    answer:
      'Know your country’s de-minimis, estimate duty and tax before you buy (that’s what this tool is for), prefer sellers who offer DDP, and keep the invoice handy in case customs asks for the declared value.',
  },
]

const STEPS = [
  {
    title: 'Customs value',
    body: 'Start with the declared value of the goods. Most countries add shipping (and insurance) to get the CIF value used for duty and tax.',
  },
  {
    title: 'Import duty',
    body: 'Apply the duty rate for the product category to the customs value. Below the country’s duty de-minimis, this is usually zero.',
  },
  {
    title: 'VAT / GST',
    body: 'Apply the consumption-tax rate to the customs value plus the duty. Many countries charge this even on low-value parcels.',
  },
  {
    title: 'Landed cost',
    body: 'Add it all up — goods + shipping + duty + tax — to get the true cost of getting the item to your door.',
  },
]

export function CustomsDutyCalculatorBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Buying from abroad? The price at checkout is rarely the final cost. When
          a parcel crosses a border it can pick up <strong>import duty</strong> and{' '}
          <strong>VAT, GST or sales tax</strong>, plus a carrier handling fee —
          and those charges are usually collected before the courier will hand
          over your package. This calculator estimates the duty, tax and total{' '}
          <strong>landed cost</strong> so there are no surprises.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">How import charges are worked out</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl bg-white p-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-light text-[13px] font-bold text-orange">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-navy">{s.title}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-2xl bg-navy p-6 text-white md:p-8">
        <h2 className="text-lg font-bold">The formula, in one line</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[14px] md:text-[15px]">
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">duty</span>
          <span className="text-orange">=</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">duty&nbsp;%</span>
          <span className="text-orange">×</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">(goods + shipping)</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[14px] md:text-[15px]">
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">tax</span>
          <span className="text-orange">=</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">tax&nbsp;%</span>
          <span className="text-orange">×</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">(goods + shipping + duty)</span>
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-white/70">
          Below a country’s de-minimis threshold, duty (and sometimes tax) drops
          to zero — which is why the same order can be charge-free to one country
          and taxed to another.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Why landed cost matters</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          Landed cost is the total you actually pay to receive an item: the
          product, the shipping, and every border charge. For cross-border
          shoppers it prevents the classic “held at customs, pay $40 to release”
          surprise. For sellers and dropshippers it’s the number that decides
          whether an international order is still profitable. Estimating it up
          front — before you buy or quote — is the difference between a smooth
          delivery and an unexpected bill at the door.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {customsDutyCalculatorFaq.map((item) => (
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
