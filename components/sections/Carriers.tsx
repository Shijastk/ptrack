import { popularCarriers } from '@/features/carriers/data/carriers'

const row1 = popularCarriers.slice(0, 6)
const row2 = popularCarriers.slice(5)

const CarrierItem = ({
  carrier,
}: {
  carrier: (typeof popularCarriers)[0]
}) => (
  <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap px-6 py-2">
    <div className="flex h-7 w-[44px] shrink-0 items-center justify-center opacity-80 [&_svg]:h-full [&_svg]:w-full">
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
      className="border-y border-border bg-white px-0 py-10"
      id="carriers"
      data-reveal="fade"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-7 px-6 text-center">
          <span className="text-[12px] uppercase tracking-[0.16em] text-muted">
            Trusted across{' '}
            <span className="font-semibold text-navy">3,200+ couriers</span>{' '}
            worldwide
          </span>
        </div>

        <div className="flex flex-col gap-2 overflow-hidden">
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] hover:[&>div]:[animation-play-state:paused]">
            <div className="flex w-max animate-[marquee-ltr_32s_linear_infinite]">
              {[...row1, ...row1, ...row1].map((c, i) => (
                <CarrierItem key={`r1-${i}`} carrier={c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
