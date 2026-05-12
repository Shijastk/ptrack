import type { ParcelStatus } from '@/shared/api/types/parcel'
import { PROGRESS_STEPS, statusToStepIndex } from '@/features/tracking/utils/timeline'
import { cn } from '@/shared/utils/cn'
import { CheckIcon, DotIcon, TruckIcon } from '@/components/ui/Icons'

export const ProgressCard = ({ status }: { status: ParcelStatus }) => {
  const current = statusToStepIndex(status)
  return (
    <div className="relative mb-6 flex items-start rounded-[20px] border border-border bg-white px-3 py-5 sm:px-7 sm:py-6">
      <div className="absolute left-11 right-11 top-[35px] h-0.5 bg-border sm:left-16 sm:right-16 sm:top-[39px]">
        <div
          className="h-full bg-green transition-all duration-300"
          style={{
            width: `${Math.min(100, (current / (PROGRESS_STEPS.length - 1)) * 100)}%`,
          }}
        />
      </div>
      {PROGRESS_STEPS.map((step, index) => {
        const done = index < current
        const active = index === current
        return (
          <div
            key={step}
            className="relative z-[1] flex flex-1 flex-col items-center gap-2 text-center"
          >
            <span
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-white text-border',
                done && 'border-green bg-green text-white',
                active &&
                  'border-orange bg-orange text-white shadow-[0_0_0_4px_rgba(249,115,22,.2)]',
              )}
            >
              {done ? (
                <CheckIcon width={14} height={14} strokeWidth="3" />
              ) : active ? (
                <TruckIcon width={20} height={20} strokeWidth="2.5" />
              ) : (
                <DotIcon width={14} height={14} />
              )}
            </span>
            <p
              className={cn(
                'text-[10px] font-bold text-muted sm:text-[11.5px]',
                (done || active) && 'text-navy',
              )}
            >
              {step}
            </p>
          </div>
        )
      })}
    </div>
  )
}
