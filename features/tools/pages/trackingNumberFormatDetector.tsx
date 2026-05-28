import { Container } from '@/components/ui/Container'
import { CheckCircleIcon, CloseIcon, InfoIcon } from '@/components/ui/Icons'

export const trackingNumberFormatDetectorFaq = [
  {
    question: 'How does the detector know which carrier a number belongs to?',
    answer:
      'It walks the number through three signal layers in order: prefix or suffix (e.g. "1Z", "TBA", trailing "GB"), exact character length, and where applicable the carrier’s published check-digit formula. A match has to satisfy all of them.',
  },
  {
    question: 'Does a match mean my parcel is on its way?',
    answer:
      'No — a match means the number is shaped like a real tracking number (right length, right prefix, correct check digit). The parcel still has to be physically scanned by the carrier before live tracking events appear.',
  },
  {
    question: 'It matches a carrier, but the carrier page shows nothing. Why?',
    answer:
      'Almost always a timing gap. A label exists as a number from the moment it is printed, but the first scan happens when the parcel is collected — often 24 to 48 hours later, longer over weekends and holidays.',
  },
  {
    question: 'Nothing matches — what should I check first?',
    answer:
      'Character count, then character class. An "O" pasted for "0", an "l" for "1", a missing digit at either end, or an order/invoice reference copied instead of the tracking number are the four causes that catch ~95% of failures.',
  },
  {
    question: 'What does "1Z" at the start mean?',
    answer:
      'A "1Z" prefix followed by 16 alphanumerics is a UPS ground or air shipment. UPS also issues short waybill numbers that start with a single letter and ten digits for some lanes.',
  },
  {
    question: 'A number ends in two letters — what is that?',
    answer:
      'That is the UPU S10 postal format: two service letters, nine digits, and a two-letter ISO country code identifying where the item was posted. "GB" is Royal Mail, "CN" is China Post, "US" is USPS international, and so on.',
  },
  {
    question: 'Why does the result show two carriers?',
    answer:
      'Some shapes are genuinely shared. Canada Post and Evri both use plain 16-digit numbers; the S10 postal format is used by dozens of national posts. Pick the one whose origin country matches your order.',
  },
  {
    question: 'Can I trust the check-digit verification?',
    answer:
      'For UPS, FedEx, USPS, Canada Post and the UPU S10 standard, yes — those carriers publish the formula and a typo will fail it. For carriers without a check digit, the match is structural only.',
  },
  {
    question: 'Some numbers just say "unknown" — why?',
    answer:
      'Regional and last-mile couriers often use plain numeric strings with no prefix, no fixed length, and no check digit. Mathematically you cannot distinguish them by shape; the only reliable source is the original shipping email.',
  },
  {
    question: 'Is anything I paste sent anywhere?',
    answer:
      'No. Detection is a pure client-side function. The number never leaves your browser.',
  },
]

const SIGNALS = [
  {
    label: 'Prefix / Suffix',
    detail: 'The first or last few characters often name the carrier outright.',
    examples: [
      ['1Z…', 'UPS'],
      ['TBA…', 'Amazon Logistics'],
      ['3S…', 'PostNL'],
      ['…GB', 'Royal Mail'],
      ['…CN', 'China Post'],
    ],
  },
  {
    label: 'Length',
    detail: 'A fixed character count rules out most candidates instantly.',
    examples: [
      ['10 digits', 'DHL Express'],
      ['12 or 15 digits', 'FedEx'],
      ['14 digits', 'DPD'],
      ['16 digits', 'Canada Post / Evri'],
      ['20–22 digits', 'USPS'],
    ],
  },
  {
    label: 'Check digit',
    detail: 'Many carriers append a computed digit. A typo flips it and the match fails.',
    examples: [
      ['UPS', 'mod-based on 18 chars'],
      ['FedEx', 'mod-7 / mod-11'],
      ['USPS', 'GS1 weighted'],
      ['UPU S10', 'weighted mod-11'],
    ],
  },
]

const PROBLEMS = [
  {
    symptom: 'Too short or too long',
    likely: 'A digit was dropped or duplicated during copy-paste',
    fix: 'Count characters against the original email.',
  },
  {
    symptom: 'Has letters that shouldn’t be there',
    likely: '"O" pasted for "0", or "l" / "I" for "1"',
    fix: 'Re-copy from the source — don’t hand-type.',
  },
  {
    symptom: 'Matches a carrier, no events on carrier site',
    likely: 'Label printed, parcel not yet collected/scanned',
    fix: 'Wait 24–48 hours and re-check.',
  },
  {
    symptom: 'Starts in a way no carrier uses',
    likely: 'You copied an order ID or invoice reference',
    fix: 'Look for the field labelled "tracking" specifically.',
  },
  {
    symptom: 'Number is very old',
    likely: 'Tracking data archived after delivery',
    fix: 'Carriers usually keep tracking 30–90 days post-delivery.',
  },
]

const FORMAT_CARDS = [
  { carrier: 'UPS', shape: '1Z + 16 alphanumeric', example: '1Z999AA10123456784' },
  { carrier: 'FedEx', shape: '12 or 15 digits', example: '123456789012' },
  { carrier: 'USPS', shape: '20–22 digits, starts with 9', example: '9400111899223817428490' },
  { carrier: 'DHL Express', shape: '10-digit air waybill', example: '1234567890' },
  { carrier: 'DHL eCommerce', shape: 'GM / LX / RX / UV + digits', example: 'GM601234567890123456' },
  { carrier: 'Royal Mail (UPU S10)', shape: '2 letters + 9 digits + country', example: 'RB123456785GB' },
  { carrier: 'China Post', shape: 'S10 ending in CN', example: 'RR123456789CN' },
  { carrier: 'Amazon Logistics', shape: 'TBA + 12 digits', example: 'TBA303300123456' },
  { carrier: 'DPD', shape: '14-digit parcel number', example: '01234567890123' },
  { carrier: 'Canada Post', shape: '16 digits', example: '1234567890123456' },
  { carrier: 'Evri (Hermes)', shape: '16 digits', example: '1234567890123456' },
  { carrier: 'PostNL', shape: '3S + 10–13 alphanumeric', example: '3SABCD1234567' },
]

export function TrackingNumberFormatDetectorBody() {
  return (
    <Container size="md" className="pb-16">
      <section>
        <p className="text-[15px] leading-relaxed text-slate">
          A tracking number isn’t random. Every carrier issues numbers in a documented shape so its own
          routing and validation systems work, and that shape leaks enough information to identify the
          carrier without any live lookup. This page explains exactly how the detector reads that signal,
          and what to do when the answer is ambiguous.
        </p>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-orange">01</span>
          <h2 className="text-xl font-bold text-navy">Three signals, read in order</h2>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {SIGNALS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white p-5"
            >
              <div className="text-[13px] font-semibold uppercase tracking-wider text-orange">
                {s.label}
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-slate">{s.detail}</p>
              <ul className="mt-4 flex flex-col gap-1.5 border-t border-border pt-3">
                {s.examples.map(([key, val]) => (
                  <li
                    key={key}
                    className="flex items-center justify-between text-[13px]"
                  >
                    <span className="font-mono text-navy">{key}</span>
                    <span className="text-muted">{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-orange">02</span>
          <h2 className="text-xl font-bold text-navy">Reading the S10 postal suffix</h2>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          International parcels sent through national posts follow the Universal Postal Union’s S10
          standard: two service letters, nine digits, then a two-letter ISO country code. That last pair
          is the most useful field on the whole number — it tells you which national post handled the
          shipment.
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl bg-white">
          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-5">
              <div className="font-mono text-[15px] text-navy">
                <span className="text-muted">RB</span>
                <span className="text-orange"> 123456785 </span>
                <span className="rounded bg-orange-light px-1.5 py-0.5 text-orange">GB</span>
              </div>
              <p className="mt-3 text-[13px] text-muted">
                Service letters, nine digits, origin code. The boxed "GB" is the part to read.
              </p>
            </div>
            <div className="p-5 text-[13px] leading-relaxed text-slate">
              <div className="grid grid-cols-2 gap-y-1.5">
                <span className="font-mono text-navy">GB</span><span>United Kingdom</span>
                <span className="font-mono text-navy">US</span><span>United States</span>
                <span className="font-mono text-navy">CN</span><span>China</span>
                <span className="font-mono text-navy">DE</span><span>Germany</span>
                <span className="font-mono text-navy">FR</span><span>France</span>
                <span className="font-mono text-navy">JP</span><span>Japan</span>
                <span className="font-mono text-navy">AU</span><span>Australia</span>
                <span className="font-mono text-navy">IN</span><span>India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-orange">03</span>
          <h2 className="text-xl font-bold text-navy">Format reference</h2>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          Every pattern the detector recognises, with an illustrative example showing the structure (not a
          real shipment).
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {FORMAT_CARDS.map((f) => (
            <div
              key={f.carrier + f.shape}
              className="rounded-xl bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-navy">{f.carrier}</span>
                <span className="text-[12px] text-muted">{f.shape}</span>
              </div>
              <div className="mt-2 font-mono text-[13px] text-orange break-all">
                {f.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-orange-light/30 p-6">
        <h2 className="text-lg font-bold text-navy">When the detector gives up</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          Many regional and last-mile couriers use plain numeric strings with no prefix, no fixed length,
          and no check digit. Two unrelated carriers can issue the same shape, so the number is
          mathematically indistinguishable. When that happens the original shipping email is the
          authoritative source — it always names the carrier.
        </p>
      </section>

      <section className="mt-12 rounded-2xl bg-navy p-6 text-white md:p-8">
        <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-widest text-orange">
          <InfoIcon className="h-4 w-4" /> What a match actually means
        </div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircleIcon className="h-5 w-5" />
              <span className="font-semibold">A match confirms</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-white/80">
              <li>Length matches a real carrier’s pattern</li>
              <li>Prefix / suffix is one a carrier issues</li>
              <li>Check digit (when published) computes correctly</li>
              <li>Character class is right (letters vs digits)</li>
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 text-orange">
              <CloseIcon className="h-5 w-5" />
              <span className="font-semibold">A match does NOT confirm</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-white/80">
              <li>Whether a real parcel was lodged</li>
              <li>Whether the carrier has scanned it yet</li>
              <li>Whether the address is deliverable</li>
              <li>Whether customs has released it</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Symptom → likely cause → fix</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          If nothing matched, or the carrier site shows nothing for a number that did match, find the row
          below. The order is the order to check.
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl border border-border">
          {PROBLEMS.map((p, i) => (
            <div
              key={p.symptom}
              className={`grid gap-2 p-5 md:grid-cols-[1.2fr_1.5fr_1.5fr] md:gap-6 ${
                i === 0 ? '' : 'border-t border-border'
              } ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                  Symptom
                </div>
                <div className="mt-1 font-semibold text-navy">{p.symptom}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                  Likely cause
                </div>
                <div className="mt-1 text-[14px] text-slate">{p.likely}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-orange">
                  Fix
                </div>
                <div className="mt-1 text-[14px] text-slate">{p.fix}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-navy">Matched, but still no movement</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          The most common follow-up — and almost always a timing issue. A label exists as a number from
          the moment it is printed in the seller’s warehouse, hours or days before the courier picks it up.
          Until that first carrier scan, the number is real but the carrier’s tracking page has nothing
          to show.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          Give it 24–48 hours (longer over weekends and holidays). If a few days pass with no scan,
          contact the sender to confirm the parcel actually shipped and that you have the right number.
        </p>
      </section>

      <FaqBlock faq={trackingNumberFormatDetectorFaq} />
    </Container>
  )
}

function FaqBlock({ faq }: { faq: { question: string; answer: string }[] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold text-navy">Frequently asked</h2>
      <dl className="mt-6 flex flex-col gap-5">
        {faq.map((item) => (
          <div key={item.question} className="border-b border-border pb-5 last:border-0">
            <dt className="font-semibold text-navy">{item.question}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-slate">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
