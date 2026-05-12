'use client'

import { useAuthStore } from '@/shared/stores/authStore'
import { useAcceptImport, useDeclineImport } from '@/features/tracking/queries/usePendingImport'
import { Button } from '@/components/ui/Button'

export const PendingImportModal = () => {
  const pending = useAuthStore((s) => s.pendingImport)
  const clearPendingImport = useAuthStore((s) => s.clearPendingImport)
  const accept = useAcceptImport()
  const decline = useDeclineImport()

  if (!pending) return null

  const busy = accept.isPending || decline.isPending

  const onAccept = async () => {
    try {
      await accept.mutateAsync(pending.importToken)
      clearPendingImport()
    } catch {
      /* surface stays open; user can retry or decline */
    }
  }

  const onDecline = async () => {
    try {
      await decline.mutateAsync(pending.importToken)
      clearPendingImport()
    } catch {
      /* surface stays open */
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pending-import-title"
      className="fixed inset-0 z-modal flex items-center justify-center bg-navy/40 px-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-[20px] border border-border bg-white p-6 shadow-lg">
        <h2 id="pending-import-title" className="text-lg font-extrabold text-navy">
          Bring your tracked items along?
        </h2>
        <p className="mt-2 text-sm text-muted">
          You have <strong>{pending.summary.parcels}</strong> parcels and{' '}
          <strong>{pending.summary.aircargos}</strong> air cargo shipments saved
          on this device. Move them into your account, or leave them behind.
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={busy}
            onClick={onDecline}
            className="rounded-[10px] border border-border bg-white px-4 py-2 text-sm font-semibold text-slate transition-colors hover:border-orange hover:text-orange disabled:opacity-50"
          >
            Discard
          </button>
          <Button onClick={onAccept} disabled={busy} size="sm">
            {busy ? 'Working…' : 'Move into account'}
          </Button>
        </div>
      </div>
    </div>
  )
}
