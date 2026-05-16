'use client'

import { Fragment } from 'react'
import {
  Apple,
  ArrowRight,
  History,
  Home,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Truck,
} from 'lucide-react'
import { FaApple } from "react-icons/fa6";
import { useComingSoonToast } from '@/components/ui/ComingSoonToast'

export const AppDownload = () => {
  const { trigger: showComingSoon, ToastEl } = useComingSoonToast()

  return (
    <section
      className="relative overflow-hidden bg-[#0B0E14] px-6 py-24 text-white"
      aria-labelledby="app-title"
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[700px]"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 50%, rgba(249,115,22,0.22) 0%, rgba(168,85,247,0.08) 38%, rgba(11,14,20,0) 72%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-[1.15fr_1fr]">
        <div data-reveal="left">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/60">
            iOS · v2.4
          </div>
          <h2
            id="app-title"
            className="mt-5 text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[48px]"
          >
            Your packages,
            <br />
            <span className="bg-gradient-to-r from-orange to-fuchsia-400 bg-clip-text text-transparent">
              in your pocket.
            </span>
          </h2>
          <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-white/60">
            Push notifications the second a scan lands. Offline access to your
            history. Beautifully fast, with no ads and no upsells.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                showComingSoon()
              }}
              className="inline-flex items-center gap-2.5 rounded-[10px] bg-white px-4 py-2 pr-[18px] text-[#0B0E14] no-underline transition-transform duration-200 hover:-translate-y-0.5"
              aria-label="Download on the App Store"
            >
              <FaApple size={24} />
              <span className="flex flex-col text-left">
                <small className="text-[10px] text-[#0B0E14]/60">
                  Download on the
                </small>
                <strong className="text-sm font-semibold">App Store</strong>
              </span>
            </a>
            {/* <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                showComingSoon()
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
            >
              Android · in beta
              <ArrowRight size={14} />
            </a> */}
          </div>
        </div>

        {/* iPhone Mockup */}
        <div
          className="relative hidden justify-center md:flex"
          aria-hidden="true"
          data-reveal="right"
        >
          <PhoneMockup />
        </div>
      </div>

      {ToastEl}
    </section>
  )
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[320px] h-[660px]">
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 opacity-70"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 50%, rgba(249,115,22,0.18) 0%, rgba(168,85,247,0.08) 38%, rgba(11,14,20,0) 72%)',
          filter: 'blur(30px)',
        }}
      />

      <div className="absolute inset-0 rounded-[44px] bg-[#0B0E14] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.6)] p-2.5 ring-1 ring-white/10">
        <div className="relative w-full h-full rounded-[36px] bg-white overflow-hidden flex flex-col">
          {/* Status bar */}
          <div className="px-5 pt-3 pb-1 flex items-center justify-between text-[10px] font-semibold text-navy">
            <span>9:41</span>
            <div className="flex items-center gap-1 text-navy">
              <SignalIcon />
              <WifiIcon />
              <BatteryIcon />
            </div>
          </div>

          {/* Header */}
          <div className="px-5 mt-2 flex items-center justify-between">
            <h3 className="text-[20px] font-semibold tracking-tight text-navy">
              My Shipments
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Refresh"
                className="w-7 h-7 rounded-full bg-bg flex items-center justify-center"
              >
                <RefreshCw className="w-3.5 h-3.5 text-muted" strokeWidth={2} />
              </button>
              <button
                type="button"
                aria-label="Search"
                className="w-7 h-7 rounded-full bg-bg flex items-center justify-center"
              >
                <Search className="w-3.5 h-3.5 text-muted" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mx-5 mt-3 rounded-full bg-bg p-0.5 flex text-[11px]">
            <span className="flex-1 rounded-full bg-white py-1.5 text-center font-semibold text-navy shadow-[0_1px_2px_rgba(10,10,15,0.06)]">
              Active(2)
            </span>
            <span className="flex-1 rounded-full py-1.5 text-center font-medium text-gray-300">
              Archive(1)
            </span>
          </div>

          {/* Cards */}
          <div className="px-3.5 mt-3 flex flex-col gap-2.5">
            <ShipmentCard
              carrier="DHL"
              title="iPhone 17 Pro"
              trackingNo="JD0146283944"
              expectedDate="28 Feb, 6:00 PM"
              urgent={false}
              status="In Transit"
              statusTone="info"
              location="Coimbatore, TN"
              timeAgo="10 min ago"
              steps={4}
              activeIdx={2}
              progressColor="orange"
            />
            <ShipmentCard
              carrier="FedEx"
              title="JBL Speaker"
              trackingNo="TRK849201834"
              expectedDate="Today, 6:00 PM"
              urgent
              status="Out for Delivery"
              statusTone="brand"
              location="Kochi, KL"
              timeAgo="2 hrs ago"
              steps={4}
              activeIdx={3}
              progressColor="green"
            />
          </div>

          {/* Floating + button */}
          <button
            type="button"
            aria-label="Add shipment"
            className="absolute bottom-16 right-4 w-11 h-11 rounded-full bg-orange text-white shadow-[0_8px_20px_-4px_rgba(249,115,22,0.45)] flex items-center justify-center"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>

          {/* Bottom nav */}
          <div className="absolute bottom-0 inset-x-0 h-12 bg-white border-t border-border flex items-center justify-around px-6">
            <div className="flex flex-col items-center gap-0.5 text-orange">
              <Home className="w-4 h-4" strokeWidth={2.25} />
              <span className="text-[9px] font-semibold">Home</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-gray-300">
              <Settings className="w-4 h-4" strokeWidth={2} />
              <span className="text-[9px] font-medium">Settings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating push notification */}
      <div className="absolute -left-10 top-28 w-[240px] rounded-2xl bg-white border border-border shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] p-3 hidden xl:block">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md bg-orange text-white text-[10px] font-bold flex items-center justify-center">
            P
          </span>
          <span className="text-[10px] font-semibold text-navy">Parceler</span>
          <span className="ml-auto text-[9px] text-gray-300">now</span>
        </div>
        <p className="mt-1.5 text-[12px] font-semibold text-navy leading-tight">
          JBL Speaker · Out for delivery
        </p>
        <p className="text-[11px] text-muted leading-tight">
          Arriving in Kochi by 6:00 PM today.
        </p>
      </div>
    </div>
  )
}

function ShipmentCard({
  carrier,
  title,
  trackingNo,
  expectedDate,
  urgent,
  status,
  statusTone,
  location,
  timeAgo,
  steps,
  activeIdx,
  progressColor,
}: {
  carrier: 'DHL' | 'FedEx'
  title: string
  trackingNo: string
  expectedDate: string
  urgent?: boolean
  status: string
  statusTone: 'brand' | 'info'
  location: string
  timeAgo: string
  steps: number
  activeIdx: number
  progressColor: 'orange' | 'green'
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-3">
      <div className="flex items-start gap-2.5">
        <CarrierLogo carrier={carrier} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-navy leading-tight truncate">
                {title}
              </p>
              <p className="text-[9px] text-gray-300 font-mono leading-tight mt-0.5">
                {trackingNo}
              </p>
            </div>
            <span className="text-gray-300 text-[14px] leading-none -mt-1">⋯</span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-[10px] font-semibold text-navy">
              Expected delivery
            </span>
            <span
              className={`text-[10px] font-semibold ${
                urgent ? 'text-orange' : 'text-muted'
              }`}
            >
              {expectedDate}
            </span>
          </div>
        </div>
      </div>

      <ProgressDots steps={steps} activeIdx={activeIdx} color={progressColor} />

      <div className="mt-2.5 flex items-center gap-1.5 text-[9px]">
        <span
          className={`rounded-full px-1.5 py-0.5 font-semibold ${
            statusTone === 'brand'
              ? 'bg-orange-light text-orange'
              : 'bg-green-bg text-green'
          }`}
        >
          {status}
        </span>
        <span className="text-navy flex items-center gap-0.5 min-w-0 font-medium">
          <MapPin
            className="w-2.5 h-2.5 shrink-0"
            fill="currentColor"
            strokeWidth={0}
            aria-hidden="true"
          />
          <span className="truncate">{location}</span>
        </span>
        <span className="ml-auto text-gray-300 shrink-0 flex items-center gap-0.5">
          <History className="w-2.5 h-2.5" strokeWidth={2} aria-hidden="true" />
          {timeAgo}
        </span>
      </div>
    </div>
  )
}

function ProgressDots({
  steps,
  activeIdx,
  color,
}: {
  steps: number
  activeIdx: number
  color: 'orange' | 'green'
}) {
  const filledBg = color === 'orange' ? 'bg-orange' : 'bg-green'
  return (
    <div className="mt-3 flex items-center px-0.5">
      {Array.from({ length: steps }).map((_, i) => {
        const isActive = i === activeIdx
        const isCompleted = i < activeIdx
        const isFilled = isActive || isCompleted
        const lineCompleted = i < activeIdx
        return (
          <Fragment key={i}>
            {isActive ? (
              <div
                className={`w-5 h-5 rounded-full ${filledBg} flex items-center justify-center shrink-0`}
              >
                <Truck
                  className="w-2.5 h-2.5 text-white"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
            ) : (
              <div
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isFilled ? filledBg : 'bg-gray-200'
                }`}
              />
            )}
            {i < steps - 1 && (
              <div
                className={`flex-1 h-[2px] ${
                  lineCompleted ? filledBg : 'bg-gray-200'
                }`}
              />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

function CarrierLogo({ carrier }: { carrier: 'DHL' | 'FedEx' }) {
  if (carrier === 'DHL') {
    return (
      <div className="w-9 h-9 rounded-md border-[1.5px] border-[#0070C0] p-0.5 shrink-0">
        <div className="w-full h-full rounded-full bg-[#FFCC00] flex items-center justify-center">
          <span className="text-[7px] font-black text-[#D40511] tracking-tight italic">
            DHL
          </span>
        </div>
      </div>
    )
  }
  return (
    <div className="w-9 h-9 rounded-full bg-[#4D148C] flex items-center justify-center shrink-0">
      <span className="text-[8px] font-black leading-none tracking-tight">
        <span className="text-white">Fed</span>
        <span className="text-[#FF6600]">Ex</span>
      </span>
    </div>
  )
}

function SignalIcon() {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="0" y="6" width="2" height="2" rx="0.5" />
      <rect x="3" y="4" width="2" height="4" rx="0.5" />
      <rect x="6" y="2" width="2" height="6" rx="0.5" />
      <rect x="9" y="0" width="2" height="8" rx="0.5" />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg width="11" height="8" viewBox="0 0 11 8" fill="none" aria-hidden="true">
      <path d="M5.5 7.5l-1-1a1.4 1.4 0 0 1 2 0l-1 1z" fill="currentColor" />
      <path
        d="M2.5 4.5a4 4 0 0 1 6 0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M0.5 2.5a7 7 0 0 1 10 0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BatteryIcon() {
  return (
    <svg width="18" height="8" viewBox="0 0 18 8" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="14" height="7" rx="1.5" stroke="currentColor" />
      <rect x="2" y="2" width="11" height="4" rx="0.5" fill="currentColor" />
      <rect x="15.5" y="2.5" width="1.5" height="3" rx="0.5" fill="currentColor" />
    </svg>
  )
}
