import { SectionHeader } from '@/components/ui/SectionHeader'
import { HelpCircleIcon } from '@/components/ui/Icons'

/**
 * Long-form, crawlable guide rendered below the carrier directory. It answers
 * the high-intent questions people actually type — "how to track a package",
 * "what does in transit mean", "which carriers can I track" — in plain semantic
 * prose so it can be quoted in Google AI Overviews and featured snippets.
 *
 * This is original, people-first reference content (not a thin templated page),
 * which is what keeps it on the right side of Google's scaled-content-abuse
 * policy. Server-rendered, no client JS.
 */

const TRACKING_STATUSES = [
  {
    term: 'Info received / Label created',
    meaning:
      'The sender has generated a shipping label and the carrier is expecting the parcel, but it has not been scanned or collected yet.',
  },
  {
    term: 'In transit',
    meaning:
      'Your package has left the origin facility and is moving through the carrier’s network toward the destination — often passing through several sorting hubs along the way.',
  },
  {
    term: 'Customs clearance / Held at customs',
    meaning:
      'An international parcel is being inspected by customs. It may clear automatically, or be held until any import duty, VAT, or tax is paid.',
  },
  {
    term: 'Out for delivery',
    meaning:
      'The parcel is loaded on a delivery vehicle and is expected to arrive at your address the same day.',
  },
  {
    term: 'Delivered',
    meaning:
      'The carrier has marked the shipment as delivered. If you can’t find it, check with neighbours, your mailbox, or the carrier’s proof-of-delivery photo.',
  },
  {
    term: 'Exception / Delivery attempted',
    meaning:
      'Something interrupted the journey — a failed delivery attempt, an address problem, weather, or a customs hold. The carrier usually retries automatically.',
  },
]

const HOW_TO_STEPS = [
  {
    title: '1. Find your tracking number',
    body: 'It’s on your shipping confirmation email, order page, or receipt — usually 8–34 letters and digits, like 1Z999AA10123456784 (UPS) or LZ123456789CN (China Post).',
  },
  {
    title: '2. Enter it into Parceler',
    body: 'Paste the number into Parceler’s tracking search. We auto-detect the courier from the format; if several carriers share a format, just pick yours from the list.',
  },
  {
    title: '3. Follow it in real time',
    body: 'See live status, the full scan history, the estimated delivery date, and a route map that stitches together every carrier handoff — all on one page.',
  },
]

export const CarrierTrackingGuide = () => {
  return (
    <section
      className="bg-bg px-6 py-20"
      id="how-to-track"
      aria-labelledby="how-to-track-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Tracking Guide"
          tagIcon={<HelpCircleIcon width={14} height={14} strokeWidth="2.5" />}
          title="How Universal Parcel Tracking Works"
          subtitle="Parceler is a free, all-in-one package tracker that follows your shipments across 3,200+ couriers and postal services worldwide — express carriers, national post, and regional last-mile partners alike."
        />

        <div className="mx-auto mt-12 max-w-[820px] space-y-5 text-[15px] leading-[1.8] text-muted">
          <p>
            Instead of opening a different courier website for every order, you
            can track any package by tracking number in one place. Parceler
            supports global express carriers like{' '}
            <strong className="font-semibold text-navy">
              FedEx, UPS, DHL and TNT
            </strong>
            , national postal services such as{' '}
            <strong className="font-semibold text-navy">
              USPS, Royal Mail, India Post, Canada Post and China Post
            </strong>
            , and fast-growing regional couriers including{' '}
            <strong className="font-semibold text-navy">
              Aramex, Delhivery, Blue Dart, DTDC, J&amp;T Express and Cainiao
            </strong>
            . Whichever one is carrying your parcel, the live status, customs
            updates, and estimated delivery date all appear in a single,
            easy-to-read timeline.
          </p>
          <p>
            Because many shipments change hands between a postal service and a
            local last-mile courier, Parceler stitches those handoffs into one
            continuous journey — so an international order from Amazon,
            AliExpress, Temu, SHEIN, eBay or Shopee stays trackable from the
            warehouse, through customs, and all the way to your door.
          </p>
        </div>

        {/* How to track — high-intent "how to track a package" query */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight text-navy">
            How to track a package by tracking number
          </h3>
          <ol
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
            role="list"
          >
            {HOW_TO_STEPS.map((step) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <h4 className="text-[15px] font-semibold text-navy">
                  {step.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.7] text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Status glossary — wins "what does <status> mean" snippets */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight text-navy">
            What your tracking status means
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-muted">
            Confused by a tracking update? Here’s what the most common parcel
            statuses actually mean.
          </p>
          <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            {TRACKING_STATUSES.map((status) => (
              <div key={status.term} className="border-l-2 border-orange pl-4">
                <dt className="text-[15px] font-semibold text-navy">
                  {status.term}
                </dt>
                <dd className="mt-1 text-[14px] leading-[1.7] text-muted">
                  {status.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
