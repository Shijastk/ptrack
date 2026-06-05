import { carrierTrackingData } from '@/features/carriers/data/carrierTracking'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TruckTagIcon } from '@/components/ui/Icons'

export const CarrierTracking = () => {
  return (
    <section
      className="bg-bg px-6 py-20"
      id="carrier-tracking"
      aria-labelledby="carrier-tracking-title"
      data-reveal="up"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Carrier Tracking"
          tagIcon={<TruckTagIcon width={14} height={14} strokeWidth="2.5" />}
          title="Track Packages from 3,200+ Carriers"
          subtitle="Parceler supports international parcel tracking across 3,200+ global carriers — including FedEx, UPS, DHL, USPS, Royal Mail, Aramex and India Post — covering express couriers, postal services, and regional logistics providers worldwide."
        />

        <ul
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {carrierTrackingData.map((carrier) => (
            <li key={carrier.id} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px]">
                {carrier.logo}
              </div>
              <div>
                <h3 className="text-[15px] font-semibold leading-snug">
                  <a
                    href={carrier.url}
                    className="text-navy transition-colors hover:text-orange"
                  >
                    {carrier.name}
                  </a>
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.65] text-muted">
                  {carrier.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
