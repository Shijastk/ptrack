import { Button } from '@/components/ui/Button'

export const LoadingPanel = () => (
  <div className="mb-6 animate-pulse rounded-[20px] border border-border bg-white p-7">
    <div className="mb-3 h-3 w-24 rounded bg-bg" />
    <div className="mb-2 h-5 w-2/3 rounded bg-bg" />
    <div className="h-3 w-1/2 rounded bg-bg" />
  </div>
)

export const ErrorPanel = ({
  message,
  details,
  onRetry,
}: {
  message: string
  details?: string
  onRetry: () => void
}) => (
  <div className="mb-6 rounded-[20px] border border-border bg-white p-7">
    <h2 className="text-base font-extrabold text-navy">Tracking unavailable</h2>
    <p className="mt-2 text-sm text-muted">{message}</p>
    {details && (
      <p className="mt-1 text-[11.5px] text-muted/80">Detail: {details}</p>
    )}
    <div className="mt-4">
      <Button size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  </div>
)
