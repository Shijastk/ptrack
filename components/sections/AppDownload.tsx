'use client'

import Image from 'next/image'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CheckCircleIcon, AppleIcon } from '@/components/ui/Icons'
import { useComingSoonToast } from '@/components/ui/ComingSoonToast'

export const AppDownload = () => {
  const { trigger: showComingSoon, ToastEl } = useComingSoonToast()

  return (
    <section
      className="bg-navy px-6 py-20 text-white"
      aria-labelledby="app-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:gap-15 md:text-left">
          <div className="flex-1" data-reveal="left">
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
                onClick={(e) => {
                  e.preventDefault()
                  showComingSoon()
                }}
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
          <div
            className="hidden md:flex md:basis-[380px] md:justify-center"
            aria-hidden="true"
            data-reveal="right"
          >
            <div className="relative w-[300px]">
              {/* Side buttons */}
              <div className="absolute -left-[3px] top-[60px] z-10">
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
                <div className="mb-2 h-6 w-[2.5px] rounded-l-[1px] bg-[#3a3a3a]" />
              </div>

              {/* Screen */}
              <div className="relative aspect-[8/16] overflow-hidden rounded-[36px] border border-white/15 bg-white shadow-[0_20px_35px_-10px_rgba(0,0,0,0.3)]">
                <Image
                  src="/parcelmobile.png"
                  alt="Parceler iOS app showing My Shipments screen"
                  fill
                  sizes="300px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {ToastEl}
    </section>
  )
}
