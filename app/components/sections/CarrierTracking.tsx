// components/sections/CarrierTracking.tsx
import { carrierTrackingData } from '@/data/carrierTracking'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TruckTagIcon } from '@/components/ui/Icons'

export const CarrierTracking = () => {
  return (
    <section
      className="bg-bg px-6 py-20"
      id="carrier-tracking"
      aria-labelledby="carrier-tracking-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Carrier Tracking"
          tagIcon={<TruckTagIcon width={14} height={14} strokeWidth="2.5" />}
          title="Track Packages from 3,200+ Carriers"
          subtitle="Parceler supports international parcel tracking with 3,200+ global carriers covering express couriers, postal services, and regional logistics providers worldwide."
        />

        <div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {carrierTrackingData.map((carrier) => (
            <article
              key={carrier.id}
              className="rounded-[20px] border border-border bg-[#F7F7F7] p-6"
              role="listitem"
            >
              <div className="mb-3.5 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white">
                  {carrier.logo}
                </div>
                <h3 className="text-[15px] font-bold leading-snug">
                  <a
                    href={carrier.url}
                    className="text-navy transition-colors hover:text-orange"
                  >
                    {carrier.name}
                  </a>
                </h3>
              </div>
              <p className="text-[13px] leading-[1.7] text-muted">
                {carrier.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
