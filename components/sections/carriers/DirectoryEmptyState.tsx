import { Button } from '@/components/ui/Button'
import { SearchOffIcon } from '@/components/ui/Icons'

export function DirectoryEmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="col-span-full px-5 py-16 text-center">
      <div className="mx-auto mb-4 text-border">
        <SearchOffIcon width={56} height={56} strokeWidth="1.5" />
      </div>
      <h3 className="mb-2 text-[17px] font-bold text-navy">
        No carriers found
      </h3>
      <p className="mb-5 text-sm text-muted">
        Try adjusting your search or filters to find what you&apos;re looking
        for.
      </p>
      <Button variant="ghost" onClick={onClear}>
        Clear all filters
      </Button>
    </div>
  )
}
