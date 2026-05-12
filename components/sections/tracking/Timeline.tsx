import type { ParcelView } from '@/shared/api/types/parcel'
import { sortedEvents } from '@/features/tracking/utils/timeline'
import { resolveCarrierName } from '@/features/tracking/utils/mapCarrier'
import { formatEventDate, formatEventTime } from '@/shared/utils/formatDate'
import { cn } from '@/shared/utils/cn'
import { ClockHandsIcon, MapPinIcon } from '@/components/ui/Icons'

export const Timeline = ({ parcel }: { parcel: ParcelView }) => {
  const events = sortedEvents(parcel.events)
  const carrierName = resolveCarrierName(parcel.carrierName, parcel.carrierCode)

  return (
    <div className="overflow-hidden rounded-[20px] border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-6 pb-4 pt-5">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-navy">
          <span className="text-orange">
            <ClockHandsIcon width={17} height={17} strokeWidth="2.5" />
          </span>
          Shipment timeline
        </h2>
        <span className="rounded-full border border-border bg-bg px-2.5 py-[3px] text-xs font-bold text-muted">
          {events.length} updates
        </span>
      </div>

      {events.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-muted">
          No tracking events yet. We’ll fetch the first update soon.
        </div>
      ) : (
        <div className="max-h-[560px] overflow-y-auto">
          {events.map((item, index) => {
            const first = index === 0
            const last = index === events.length - 1
            const key = `${item.at}-${item.description}-${index}`
            return (
              <article
                key={key}
                className="grid grid-cols-[80px_minmax(0,1fr)]"
              >
                <div className="flex flex-col items-end whitespace-nowrap py-5 pl-4 text-[11px] text-muted sm:pl-6">
                  <strong>{formatEventDate(item.at)}</strong>
                  <span>{formatEventTime(item.at)}</span>
                </div>
                <div
                  className={cn(
                    'relative ml-3 border-l-2 border-border py-5 pl-5 pr-4 sm:ml-4 sm:px-6',
                    last && 'border-l-transparent',
                  )}
                >
                  <span
                    className={cn(
                      'absolute -left-[9px] top-6 h-4 w-4 rounded-full border-2 border-border bg-white',
                      first &&
                        'border-orange bg-orange shadow-[0_0_0_3px_rgba(249,115,22,.2)]',
                    )}
                  />
                  <div>
                    {carrierName && (
                      <div className="mb-1 inline-flex items-center rounded border border-border bg-bg px-2 py-0.5 text-[10px] font-extrabold text-slate">
                        {carrierName}
                      </div>
                    )}
                    <h3
                      className={cn(
                        'mb-[3px] text-sm font-extrabold text-navy',
                        first && 'text-orange',
                      )}
                    >
                      {item.description}
                    </h3>
                    {item.location && (
                      <p className="flex items-center gap-1 text-[12.5px] text-muted">
                        <MapPinIcon width={13} height={13} strokeWidth="2.5" />
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
