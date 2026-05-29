import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import type { CarrierContent } from '@/features/carriers/data/carrierContent'

export function HowToTrack({
  carrier,
  content,
}: {
  carrier: DirectoryCarrier
  content?: CarrierContent | null
}) {
  const guide = content?.trackingGuide?.length ? content.trackingGuide : null
  return (
    <section className="border-y border-border bg-bg" data-reveal="up">
      <div className="mx-auto max-w-[1160px] px-6 py-16">
        <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
          Two ways to track {carrier.name}
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Either method works. Parceler is faster when you order from multiple carriers and
          want one timeline for everything.
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
          <div className="md:pr-10">
            <div className="text-xs font-bold uppercase tracking-wider text-muted">
              Option A · Carrier site
            </div>
            <h3 className="mt-2 text-lg font-bold text-navy">
              Track on {carrier.name}.com
            </h3>
            <ol className="mt-5 flex flex-col gap-3 text-sm leading-6 text-slate">
              {guide ? (
                guide.map((step, i) => (
                  <li key={i}>
                    <span className="font-semibold text-navy">{i + 1}.</span> {step}
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <span className="font-semibold text-navy">1.</span> Visit{' '}
                    {carrier.website ? (
                      <a
                        className="text-orange hover:underline"
                        href={carrier.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {carrier.domain ?? carrier.website}
                      </a>
                    ) : (
                      `${carrier.name}'s website`
                    )}{' '}
                    and find the &quot;Track&quot; or &quot;Track &amp; Trace&quot; box.
                  </li>
                  <li>
                    <span className="font-semibold text-navy">2.</span> Paste your tracking number
                    exactly as it appears on your shipping confirmation.
                  </li>
                  <li>
                    <span className="font-semibold text-navy">3.</span> Submit and review the
                    status history. Refresh manually for new updates.
                  </li>
                </>
              )}
            </ol>
          </div>

          <div className="md:pl-10">
            <div className="text-xs font-bold uppercase tracking-wider text-orange">
              Option B · Parceler (recommended)
            </div>
            <h3 className="mt-2 text-lg font-bold text-navy">Track on Parceler</h3>
            <ol className="mt-5 flex flex-col gap-3 text-sm leading-6 text-slate">
              <li>
                <span className="font-semibold text-navy">1.</span> Paste your {carrier.name}{' '}
                number above. No sign-up.
              </li>
              <li>
                <span className="font-semibold text-navy">2.</span> Parceler auto-detects the
                carrier — no dropdown to pick from.
              </li>
              <li>
                <span className="font-semibold text-navy">3.</span> See every scan event,
                location, and timestamp on a single timeline.
              </li>
              <li>
                <span className="font-semibold text-navy">4.</span> Optionally subscribe to
                push or email alerts for status changes.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
