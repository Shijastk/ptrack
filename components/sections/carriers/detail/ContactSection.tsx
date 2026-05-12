import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import { GlobeIcon, MessageCircleIcon, PhoneIcon } from '@/components/ui/Icons'

export function ContactSection({ carrier }: { carrier: DirectoryCarrier }) {
  console.log(carrier,"carreies")
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-20" data-reveal="up">
      <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
        Contacting {carrier.name}
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        Parceler doesn&apos;t operate {carrier.name}&apos;s delivery network — questions about
        a specific parcel need to go to them directly.
      </p>

      <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-3">
        <div className="flex gap-4">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
            <GlobeIcon className="h-4 w-4" />
          </span>
          <div>
            <dt className="font-semibold text-navy">Support site</dt>
            <dd className="mt-1 text-sm leading-6 text-muted">
              {carrier.website ? (
                <>
                  <a
                    className="text-orange hover:underline"
                    href={carrier.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {carrier.domain ?? carrier.website}
                  </a>{' '}
                  — forms, claims, self-service.
                </>
              ) : (
                <>Visit {carrier.name} directly for forms, claims, self-service.</>
              )}
            </dd>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
            <MessageCircleIcon className="h-4 w-4" strokeWidth="2" />
          </span>
          <div>
            <dt className="font-semibold text-navy">Live chat</dt>
            <dd className="mt-1 text-sm leading-6 text-muted">
              Widget on most {carrier.name} pages during local business hours.
            </dd>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-light text-orange">
            <PhoneIcon className="h-4 w-4" />
          </span>
          <div>
            <dt className="font-semibold text-navy">Phone</dt>
            <dd className="mt-1 text-sm leading-6 text-muted">
              {carrier.tel ? (
                <a className="text-orange hover:underline" href={`tel:${carrier.tel.replace(/\s+/g, '')}`}>
                  {carrier.tel}
                </a>
              ) : (
                <>Country-specific helplines for {carrier.country} and {carrier.region}.</>
              )}
            </dd>
          </div>
        </div>
      </dl>
    </section>
  )
}
