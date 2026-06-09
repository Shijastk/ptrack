'use client'

import { Button } from '@/components/ui/Button'

export const UnregisteredBanner = ({
  busy,
  onChangeCarrier,
}: {
  busy?: boolean
  onChangeCarrier: () => void
}) => (
  <div className="mb-5 flex flex-col items-start gap-3 rounded-[20px] border border-[#FEE2E2] bg-[#FEF2F2] p-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B91C1C]">
        Carrier not identified
      </div>
      <p className="mt-1 text-sm text-navy">
        We couldn’t match this number to a carrier. Pick the correct one to start
        receiving updates.
      </p>
    </div>
    <Button size="sm" onClick={onChangeCarrier} disabled={busy}>
      {busy ? 'Updating…' : 'Change carrier'}
    </Button>
  </div>
)
