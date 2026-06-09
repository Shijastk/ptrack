import Image from 'next/image'
import Link from 'next/link'
import {
  getInitials,
  isLightColor,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierDirectory'

export function CarrierCard({ carrier }: { carrier: DirectoryCarrier }) {
  const light = carrier.color ? isLightColor(carrier.color) : true
  return (
    <Link
      href={`/carriers/${carrier.id}`}
      className="flex items-center gap-4 rounded-none px-3 py-3.5 text-inherit no-underline transition-colors hover:rounded-xl hover:bg-black/[0.04]"
    >
      {carrier.logoUrl ? (
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-border bg-white p-1.5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <Image
            src={carrier.logoUrl}
            alt={`${carrier.name} logo`}
            width={120}
            height={120}
            className="h-full w-full object-contain"
            unoptimized
          />
        </div>
      ) : (
        <div
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] text-[15px] font-extrabold tracking-tight shadow-[0_2px_6px_rgba(15,23,42,0.12)]"
          style={{ background: carrier.color ?? '#F1F5F9', color: light ? '#0F172A' : '#fff' }}
        >
          {getInitials(carrier.name)}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-px">
        <div className="text-[15px] font-bold leading-snug text-navy">
          {carrier.name}
        </div>
        <div className="text-[13px] leading-snug text-muted">
          {carrier.country}
        </div>
        <div className="text-[13px] font-medium leading-snug text-orange">
          {carrier.name} Tracking
        </div>
      </div>
    </Link>
  )
}
