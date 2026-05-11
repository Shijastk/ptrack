// components/sections/AppDownload.tsx
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CheckCircleIcon, AppleIcon } from '@/components/ui/Icons'

export const AppDownload = () => {
  return (
    <section
      className="bg-navy px-6 py-20 text-white"
      aria-labelledby="app-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:gap-15 md:text-left">
          <div className="flex-1">
            <SectionHeader
              tag="Available on iOS"
              tagIcon={<CheckCircleIcon width={14} height={14} strokeWidth="2.5" />}
              title="Take Parceler Everywhere You Go"
              subtitle="Download the free iOS app for push notifications, offline access, and a beautifully designed tracking experience on the go."
              className="items-center text-center md:items-start md:text-left"
              titleClassName="text-white"
            />

            <div className="mt-8 flex flex-wrap justify-center gap-3.5 md:justify-start">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 rounded-xl bg-black px-4 py-1.5 pr-[18px] no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1a1a1a]"
                aria-label="Download on the App Store"
              >
                <AppleIcon className="h-6 w-6 text-white" />
                <span className="flex flex-col">
                  <small className="text-[10px] text-white/70">
                    Download on the
                  </small>
                  <strong className="text-sm font-semibold text-white">
                    App Store
                  </strong>
                </span>
              </a>
            </div>
          </div>

          {/* iPhone Mockup */}
          <div className="hidden md:flex md:basis-[380px] md:justify-center" aria-hidden="true">
            <div className="relative w-[300px]">
              {/* Side buttons */}
              <div className="absolute -left-[3px] top-[60px] z-10">
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
              </div>

              {/* Screen */}
              <div className="relative aspect-[9/18] overflow-hidden rounded-[36px] border border-white/15 bg-black shadow-[0_20px_35px_-10px_rgba(0,0,0,0.3)]">
                {/* Dynamic Island */}
                <div className="absolute left-1/2 top-2.5 z-50 flex h-[30px] w-[100px] -translate-x-1/2 items-center justify-between rounded-[20px] border border-white/10 bg-[#0a0a0a] px-3.5 backdrop-blur-md">
                  <div className="h-2 w-2 rounded-full bg-[#34c759] shadow-[0_0_3px_#34c759]" />
                  <span className="text-[13px] font-semibold text-white">
                    9:41
                  </span>
                </div>

                {/* Screen content */}
                <div className="h-full overflow-y-auto bg-[linear-gradient(180deg,#f8f9fa_0%,#e9ecef_100%)] px-3.5 pb-3.5 pt-[52px]">
                  <div className="mb-3.5 text-xl font-bold tracking-[-0.5px] text-navy">
                    My Shipments
                  </div>

                  <PhoneCard
                    id="1Z999AA101234567"
                    carrier="FedEx — Updated 2h ago"
                    status="Delivered"
                    transit={false}
                    width="100%"
                  />
                  <PhoneCard
                    id="DHL-90443778596"
                    carrier="DHL — Updated 30m ago"
                    status="In Transit"
                    transit
                    width="65%"
                  />
                  <PhoneCard
                    id="BD-44219876543"
                    carrier="Bluedart — Updated 1h ago"
                    status="Out for Delivery"
                    transit
                    width="90%"
                  />
                </div>

                {/* Home bar */}
                <div className="absolute bottom-1.5 left-1/2 z-50 h-1 w-[110px] -translate-x-1/2 rounded-full bg-white/90" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface PhoneCardProps {
  id: string
  carrier: string
  status: string
  transit: boolean
  width: string
}

const PhoneCard = ({ id, carrier, status, transit, width }: PhoneCardProps) => (
  <div className="mb-2.5 rounded-2xl bg-white p-3 shadow-[0_2px_6px_rgba(0,0,0,0.04)]">
    <div className="mb-2.5 flex items-start justify-between">
      <div>
        <div className="mb-0.5 font-mono text-xs font-semibold leading-snug text-navy">
          {id}
        </div>
        <div className="text-[10px] text-muted">{carrier}</div>
      </div>
      <span
        className={
          'whitespace-nowrap rounded-[10px] px-2 py-[3px] text-[9px] font-semibold ' +
          (transit ? 'bg-[#ffc107] text-navy' : 'bg-[#28a745] text-white')
        }
      >
        {status}
      </span>
    </div>
    <div className="h-[3px] overflow-hidden rounded-md bg-[#e9ecef]">
      <div
        className="h-full rounded-md bg-[linear-gradient(90deg,#007aff,#0051d5)]"
        style={{ width }}
      />
    </div>
  </div>
)
