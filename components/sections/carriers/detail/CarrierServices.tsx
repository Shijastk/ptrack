import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import type { CarrierContent } from '@/features/carriers/data/carrierContent'

export function CarrierServices({
  carrier,
  content,
}: {
  carrier: DirectoryCarrier
  content?: CarrierContent | null
}) {
  const services = content?.services
  if (!services?.length) return null

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16" data-reveal="up">
      <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
        {carrier.name} services
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        The shipping options you&apos;ll most often see on {carrier.name} parcels.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.name}
            className="rounded-2xl border border-border bg-white p-6"
          >
            <h3 className="text-lg font-bold text-navy">{service.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate">{service.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
