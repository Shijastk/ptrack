import {
  CATEGORY_LABELS,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierSource'
import { LinkIcon } from '@/components/ui/Icons'

export function CarrierAbout({ carrier }: { carrier: DirectoryCarrier }) {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-16" data-reveal="left">
      <div className="grid gap-10 md:grid-cols-[1fr_280px]">
        <div>
          <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
            About {carrier.name}
          </h2>
          <p className="mt-4 leading-relaxed text-slate">
            {carrier.name} is a {CATEGORY_LABELS[carrier.category].toLowerCase()} carrier based
            in {carrier.country}, operating across the {carrier.region} region. Most shoppers
            encounter {carrier.name} when buying from local sellers or marketplaces that ship
            out of the region, and on international orders handed off from a partner network
            at the border.
          </p>
          {carrier.description && (
            <p className="mt-3 leading-relaxed text-slate">
              {carrier.description}
            </p>
          )}
        </div>

        <aside className="md:border-l md:border-border md:pl-8">
          <dl className="flex flex-col gap-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Country</dt>
              <dd className="mt-1 font-semibold text-navy">{carrier.country}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Region</dt>
              <dd className="mt-1 font-semibold text-navy">{carrier.region}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Category</dt>
              <dd className="mt-1 font-semibold text-navy">{CATEGORY_LABELS[carrier.category]}</dd>
            </div>
            {carrier.website && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Website</dt>
                <dd className="mt-1 inline-flex items-center gap-1.5">
                  <LinkIcon className="h-3.5 w-3.5 text-orange" />
                  <a
                    className="font-semibold text-orange hover:underline"
                    href={carrier.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {carrier.domain ?? carrier.website}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </section>
  )
}
