import { Container } from '@/components/ui/Container'

export const hsCodeLookupFaq = [
  {
    question: 'What is an HS code?',
    answer:
      'HS stands for Harmonized System — a global product classification maintained by the World Customs Organization. Every traded product has a 6-digit HS code that customs authorities use to decide the duty rate and any restrictions. The first 6 digits are the same in every country, which is why this lookup works internationally.',
  },
  {
    question: 'What is the difference between an HS code, an HTS code and a commodity code?',
    answer:
      'They share the same first 6 digits. “HS code” is the 6-digit international root. Countries then add more digits for their own tariff: the US calls its 10-digit version an HTS code, the EU uses a 10-digit TARIC code, and the UK uses a 10-digit commodity code. Start with the HS code here, then look up the extra digits in the destination country’s tariff.',
  },
  {
    question: 'How many digits do I actually need?',
    answer:
      'For a customs declaration you usually need the full country code — 8 digits for exports, 10 for imports in most countries. The 6-digit HS code shown here is enough to find the right heading and get a duty estimate; add the country-specific digits before you file the actual paperwork.',
  },
  {
    question: 'What happens if I use the wrong HS code?',
    answer:
      'An incorrect code can mean paying too much duty, having a parcel held or inspected at customs, or — if customs sees it as under-declaration — fines. When in doubt, use the official Binding Tariff Information service in the destination country or ask a customs broker to confirm.',
  },
  {
    question: 'Is this lookup official?',
    answer:
      'No — it’s a quick reference covering the products people import most often, accurate to the 6-digit subheading. It is not legal classification advice. Always verify the full code against the importing country’s official tariff schedule before declaring goods.',
  },
]

const STEPS = [
  {
    title: 'Search the product',
    body: 'Type what the item actually is — “running shoes”, “smartphone”, “roasted coffee”. You can also type the first digits of a code you already have.',
  },
  {
    title: 'Match the description',
    body: 'Read the tariff description next to each result. HS codes classify by material and use, so “cotton t-shirt” and “wool sweater” sit under different headings.',
  },
  {
    title: 'Take the 6-digit code',
    body: 'Copy the 6-digit HS code. It is valid worldwide and is the root of every country’s longer tariff number.',
  },
  {
    title: 'Add the country digits',
    body: 'Look the 6-digit code up in the destination country’s tariff (US HTS, EU TARIC, UK Global Tariff) to get the full code and the exact duty rate.',
  },
]

export function HsCodeLookupBody() {
  return (
    <Container size="lg" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          Every parcel that crosses a border needs an <strong>HS code</strong> —
          the commodity code customs uses to work out duty, tax and whether the
          goods are restricted. Get it wrong and the package can be delayed,
          inspected or over-charged. Search the product below to find its
          internationally-valid 6-digit code, then use it to estimate your import
          charges.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">How to find the right code</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl bg-white p-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-light text-[13px] font-bold text-orange">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-navy">{s.title}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-2xl bg-navy p-6 text-white md:p-8">
        <h2 className="text-lg font-bold">How an HS code is built</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[14px] md:text-[15px]">
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">61</span>
          <span className="text-white/40">chapter</span>
          <span className="text-orange">·</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">09</span>
          <span className="text-white/40">heading</span>
          <span className="text-orange">·</span>
          <span className="rounded-md bg-white/10 px-2.5 py-1.5">10</span>
          <span className="text-white/40">subheading</span>
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-white/70">
          Reading <span className="font-mono text-white">6109.10</span> left to
          right: chapter 61 (knitted apparel), heading 6109 (T-shirts &amp;
          vests), subheading 6109.10 (of cotton). Each pair of digits narrows the
          product down.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Why the code matters</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          The HS code is the single biggest factor in how much duty you pay — two
          similar-looking products can carry very different rates. It also drives
          customs clearance speed: a clear, correct code lets a parcel be assessed
          automatically, while a missing or vague one flags it for manual review.
          For sellers it decides landed cost and margin; for shoppers it’s the
          difference between a smooth delivery and a surprise bill at the door.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
        <dl className="mt-6 flex flex-col gap-5">
          {hsCodeLookupFaq.map((item) => (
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
