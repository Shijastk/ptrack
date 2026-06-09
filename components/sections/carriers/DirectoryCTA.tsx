import { ArrowRightIcon } from '@/components/ui/Icons'

export function DirectoryCTA() {
  return (
    <div
      className="border-t border-border bg-white px-6 py-12 text-center max-[600px]:px-4 max-[600px]:py-9"
      data-reveal="up"
    >
      <p className="mb-2 text-[15px] text-muted">
        Can&apos;t find your carrier? We&apos;re adding new ones every day.
      </p>
      <a
        href="mailto:support@parcelerapp.com"
        className="inline-flex items-center gap-1 text-[15px] font-semibold text-orange no-underline hover:underline"
      >
        Contact Support to add a carrier
        <ArrowRightIcon width={14} height={14} strokeWidth="2.5" />
      </a>
    </div>
  )
}
