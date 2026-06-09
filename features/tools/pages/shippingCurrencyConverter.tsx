import { Container } from '@/components/ui/Container'

export const shippingCurrencyConverterFaq = [
  {
    question: 'Where do the rates come from?',
    answer:
      'The European Central Bank’s daily reference rates, fetched via the open Frankfurter API. The ECB publishes once per business day at around 16:00 CET.',
  },
  {
    question: 'Are these real-time market rates?',
    answer:
      'No. They refresh once per business day. For reconciliation, planning and reference pricing they’re ideal; for live trading you’d want a market data feed.',
  },
  {
    question: 'Which currencies are covered?',
    answer:
      'About 30 major currencies including USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, SGD and most major European, Asian and emerging-market currencies.',
  },
  {
    question: 'Why is my bank’s rate different?',
    answer:
      'Banks and payment providers add a spread on top of the reference rate — that spread is their margin. Reference rates are neutral mid-market; your bank’s rate is the customer-facing one with fees included.',
  },
  {
    question: 'Do I need an API key?',
    answer:
      'No. Frankfurter is fully open and the call is made directly from your browser. Nothing is stored.',
  },
]

const USE_CASES = [
  {
    role: 'Reconciling a carrier invoice',
    fit: 'Yes',
    fitClass: 'text-green-700 bg-green-50',
    detail: 'Neutral, dated, auditable — exactly what finance teams want.',
  },
  {
    role: 'Pricing a cross-border quote',
    fit: 'Yes',
    fitClass: 'text-green-700 bg-green-50',
    detail: 'Use the rate as a baseline and add a small spread for FX safety.',
  },
  {
    role: 'Declaring customs value',
    fit: 'Yes',
    fitClass: 'text-green-700 bg-green-50',
    detail: 'Most authorities accept ECB-sourced rates as the daily reference.',
  },
  {
    role: 'Live FX trading',
    fit: 'No',
    fitClass: 'text-orange bg-orange-light/40',
    detail: 'These rates are daily, not real-time. Use a market data feed.',
  },
  {
    role: 'Customer wallet conversion',
    fit: 'No',
    fitClass: 'text-orange bg-orange-light/40',
    detail: 'Use the payment provider’s rate — it includes their fees and margin.',
  },
]

export function ShippingCurrencyConverterBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Cross-border shipping means juggling currencies — a quote in EUR, a buyer in USD, a duty in
          GBP. This converter uses live European Central Bank reference rates, fetched through the open
          Frankfurter API. No API key, no signup, no rate-limit hassle. Below, the context on what those
          rates are good for and what they’re not.
        </p>
      </section>

      <section className="mt-12 rounded-2xl bg-white p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-orange">
              Source
            </div>
            <div className="mt-2 text-2xl font-bold text-navy">ECB reference rates</div>
            <p className="mt-3 text-[14px] leading-relaxed text-slate">
              Published once per business day at ~16:00 CET, sourced from a daily market poll. Widely
              used by accounting systems, tax authorities and reporting platforms as the neutral
              reference.
            </p>
          </div>
          <div className="hidden h-24 w-px bg-border md:block" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-orange">
              Delivery
            </div>
            <div className="mt-2 text-2xl font-bold text-navy">Frankfurter API</div>
            <p className="mt-3 text-[14px] leading-relaxed text-slate">
              An open, free wrapper over the ECB feed. No key, no quota, no auth header. Called
              directly from your browser — nothing you type touches our servers.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Where ECB rates fit (and where they don’t)</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          Reference rates are the right tool for accounting, planning and reporting. They are the wrong
          tool any time real money is moving at the customer level.
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl">
          {USE_CASES.map((u, i) => (
            <div
              key={u.role}
              className={`grid gap-3 px-5 py-4 md:grid-cols-[1.4fr_auto_2fr] md:items-center md:gap-6 ${
                i === 0 ? '' : ''
              }bg-white`}
            >
              <div className="font-semibold text-navy">{u.role}</div>
              <div
                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[12px] font-semibold ${u.fitClass}`}
              >
                {u.fit}
              </div>
              <p className="text-[14px] leading-relaxed text-slate">{u.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-gray-50 p-6">
          <h3 className="font-semibold text-navy">Reference rate</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-slate">
            The mid-market figure with no margin baked in. Auditable and neutral — what tax authorities
            and reporting systems expect.
          </p>
          <p className="mt-3 text-[13px] text-muted">
            Example: GBP→EUR mid-market is 1.1820 on a given day.
          </p>
        </div>
        <div className="rounded-2xl bg-gray-50 p-6">
          <h3 className="font-semibold text-navy">Bank / provider rate</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-slate">
            The reference rate minus a spread for the provider’s margin. What a customer actually
            receives when money moves.
          </p>
          <p className="mt-3 text-[13px] text-muted">
            Example: same day, a high-street bank may quote 1.15 — a 1.7% spread.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {shippingCurrencyConverterFaq.map((item) => (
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
