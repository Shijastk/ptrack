'use client'

import { useEffect, useState } from 'react'
import type { ParcelStatus } from '@/shared/api/types/parcel'
import { PROGRESS_STEPS, statusToStepIndex } from '@/features/tracking/utils/timeline'
import { cn } from '@/shared/utils/cn'
import { CheckIcon, DotIcon, TruckIcon } from '@/components/ui/Icons'

const STEP_DELAY_MS = 550
const START_DELAY_MS = 150

export const ProgressCard = ({ status }: { status: ParcelStatus }) => {
  const current = statusToStepIndex(status)
  const [running, setRunning] = useState(false)
  const [litUpTo, setLitUpTo] = useState(-1)

  useEffect(() => {
    setRunning(false)
    setLitUpTo(-1)
    const timeouts: ReturnType<typeof setTimeout>[] = []
    timeouts.push(setTimeout(() => setRunning(true), START_DELAY_MS))
    timeouts.push(setTimeout(() => setLitUpTo(0), START_DELAY_MS))
    for (let i = 1; i <= current; i++) {
      timeouts.push(
        setTimeout(() => setLitUpTo(i), START_DELAY_MS + i * STEP_DELAY_MS),
      )
    }
    return () => timeouts.forEach(clearTimeout)
  }, [current])

  const finalWidth = Math.min(100, (current / (PROGRESS_STEPS.length - 1)) * 100)
  const lineWidth = running ? finalWidth : 0
  const lineDuration = current * STEP_DELAY_MS
  const edgeInset = `${50 / PROGRESS_STEPS.length}%`

  return (
    <div className="mb-6 rounded-[20px] border border-border bg-white px-3 py-5 sm:px-7 sm:py-6">
      <div className="relative flex items-start">
        <div
          className="absolute top-[15px] h-0.5 bg-border sm:top-[15px]"
          style={{ left: edgeInset, right: edgeInset }}
        >
          <div
            className="h-full bg-green"
            style={{
              width: `${lineWidth}%`,
              transition: `width ${lineDuration}ms linear`,
            }}
          />
        </div>
        {PROGRESS_STEPS.map((step, index) => {
        const passed = index <= litUpTo
        const active = index === litUpTo && litUpTo === current
        const done = passed && !active
        return (
          <div
            key={step}
            className="relative z-[1] flex flex-1 flex-col items-center gap-2 text-center"
          >
            <span
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-white text-border transition-[transform,background-color,border-color,box-shadow,color] duration-300',
                passed ? 'scale-100' : 'scale-90',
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
                'text-[10px] font-bold text-muted transition-colors duration-300 sm:text-[11.5px]',
                (done || active) && 'text-navy',
              )}
            >
              {step}
            </p>
          </div>
        )
        })}
      </div>
    </div>
  )
}
