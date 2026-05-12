import { popularCarriers } from '@/features/carriers/data/carriers'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TruckTagIcon } from '@/components/ui/Icons'

const row1 = popularCarriers.slice(0, 6)
const row2 = popularCarriers.slice(5)

const CarrierItem = ({
  carrier,
}: {
  carrier: (typeof popularCarriers)[0]
}) => (
  <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[10px] bg-white px-4 py-2.5">
    <div className="flex h-8 w-[52px] shrink-0 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
      {carrier.logo}
    </div>
    <span className="text-[13px] font-semibold leading-tight text-slate">
      {carrier.name}
    </span>
  </div>
)

export const Carriers = () => {
  return (
    <section
      className="bg-bg px-6 py-20"
      id="carriers"
      aria-labelledby="carriers-title"
      data-reveal="fade"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Supported Carriers"
          tagIcon={<TruckTagIcon width={14} height={14} strokeWidth="2.5" />}
          title="3,200+ Carriers Worldwide"
          subtitle="From global express couriers to regional postal services across Asia, Europe, and the Americas — we've got you covered."
        />

        <div className="mt-12 flex flex-col gap-3.5 overflow-hidden">
          {/* Row 1 — left to right */}
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] hover:[&>div]:[animation-play-state:paused]">
            <div className="flex w-max gap-3 animate-[marquee-ltr_22s_linear_infinite]">
              {[...row1, ...row1, ...row1].map((c, i) => (
                <CarrierItem key={`r1-${i}`} carrier={c} />
              ))}
            </div>
          </div>

          {/* Row 2 — right to left */}
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)] hover:[&>div]:[animation-play-state:paused]">
            <div className="flex w-max gap-3 animate-[marquee-rtl_22s_linear_infinite]">
              {[...row2, ...row2, ...row2].map((c, i) => (
                <CarrierItem key={`r2-${i}`} carrier={c} />
              ))}
            </div>
          </div>
        </div>

        <p className="mt-7 text-center text-sm text-muted">
          Don&apos;t see your carrier?{' '}
          <a
            href="mailto:support@parcelerapp.com"
            className="font-semibold text-orange hover:underline"
          >
            Contact us
          </a>{' '}
          and we&apos;ll add it.
        </p>
      </div>
    </section>
  )
}
