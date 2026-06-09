import Image from 'next/image'
import {
  getInitials,
  isLightColor,
  type DirectoryCarrier,
} from '@/features/carriers/data/carrierDirectory'
import type { CarrierContent } from '@/features/carriers/data/carrierContent'
import { getCategoryProfile } from '@/features/carriers/utils/carrierTheme'
import { GlobeIcon, LinkIcon, MapPinIcon } from '@/components/ui/Icons'
import { HERO_H1_CLASS } from '@/lib/ui/headings'
import { cn } from '@/lib/utils/cn'

export function CarrierHero({
  carrier,
  content,
  accent,
}: {
  carrier: DirectoryCarrier
  content?: CarrierContent | null
  accent: string
}) {
  const initials = getInitials(carrier.name)
  const light = carrier.color ? isLightColor(carrier.color) : true
  const profile = getCategoryProfile(carrier.category)

  return (
    <>
      <section className="border-y border-border bg-bg py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center gap-5 px-6 text-center md:flex-row md:text-left">
          {carrier.logoUrl ? (
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 ring-2"
              style={{ ['--tw-ring-color' as string]: `${accent}33` }}
            >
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
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold"
              style={{ background: carrier.color ?? '#F1F5F9', color: light ? '#0F172A' : '#fff' }}
            >
              {initials}
            </div>
          )}

          <div>
            <div
              className="text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: accent }}
            >
              {profile.eyebrow}
            </div>
            <h1 className={cn('mt-2', HERO_H1_CLASS)}>
              {carrier.name} Tracking
            </h1>
          </div>
        </div>
      </section>

      <div className="px-6 pt-12">
        <p className="mx-auto max-w-3xl text-center leading-relaxed text-muted">
          {content?.intro ? (
            content.intro
          ) : (
            <>
              Track your {carrier.name} parcel with unparalleled ease and precision.
              Enter your {carrier.name} tracking number below for live status updates
              that bring you into the heart of the delivery process. As your shipment
              arrives from origin to your doorstep, our tracking service provides
              real-time insights every step of the journey.
              {carrier.description ? ` ${carrier.description}` : ''}
            </>
          )}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-semibold text-slate">
          {profile.tagline.replace(/\{name\}/g, carrier.name)}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 py-8 text-sm text-slate">
        <div className="flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 text-muted" />
          {carrier.country}
        </div>

        <div className="flex items-center gap-2">
          <GlobeIcon className="h-4 w-4 text-muted" />
          {carrier.region}
        </div>

        {carrier.website && (
          <div className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4 text-orange" />
            <a
              className="text-orange hover:underline"
              href={carrier.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              {carrier.domain ?? carrier.website}
            </a>
          </div>
        )}
      </div>
    </>
  )
}
