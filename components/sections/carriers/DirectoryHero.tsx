import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { REGIONS } from '@/features/carriers/data/carrierSource'
import { CloseIcon, SearchIcon, StarIcon } from '@/components/ui/Icons'

interface DirectoryHeroProps {
  searchQuery: string
  onSearchChange: (v: string) => void
  region: string
  setRegion: (v: string) => void
  category: string
  setCategory: (v: string) => void
  filteredCount: number
}

export function DirectoryHero({
  searchQuery,
  onSearchChange,
  region,
  setRegion,
  category,
  setCategory,
  filteredCount,
}: DirectoryHeroProps) {
  return (
    <section className="bg-[linear-gradient(160deg,#FFF4ED_0%,#FFFFFF_50%,#F8FAFC_100%)] px-6 pb-14 pt-16 text-center max-[600px]:px-4 max-[600px]:pb-10 max-[600px]:pt-12">
      <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-orange-light px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-orange">
        <StarIcon width={12} height={12} />
        Trusted by 50,000+ users
      </div>

      <h1 className="mx-auto mb-4 max-w-[600px] text-[clamp(28px,4.5vw,48px)] font-extrabold leading-[1.1] tracking-[-1.2px] text-navy text-balance">
        All Supported <span className="text-orange">Carriers</span>
      </h1>

      <p className="mx-auto mb-8 max-w-[480px] text-[clamp(15px,1.8vw,17px)] text-muted text-pretty">
        We track packages from over 3,200+ carriers worldwide. Search or browse
        to find your shipping provider and stay updated on every delivery.
      </p>

      <div className="mx-auto mb-3 flex max-w-[520px] flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 text-[#94A3B8]">
            <SearchIcon width={18} height={18} />
          </span>

          <Input
            type="text"
            placeholder="Search for a carrier (e.g. FedEx, BlueDart...)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoComplete="off"
            spellCheck="false"
            className="rounded-xl py-3 pl-12 pr-10 text-[15px]"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1 text-muted transition-all duration-150 hover:bg-black/5 hover:text-navy active:scale-90 active:bg-black/10"
            >
              <CloseIcon width={14} height={14} strokeWidth="2.5" />
            </button>
          )}
        </div>

        <Button size="lg" className="shrink-0 rounded-xl">
          Search
        </Button>
      </div>

      <p className="mx-auto max-w-[520px] text-center text-[13px] text-muted">
        Try searching by name or carrier code
      </p>

      <div className="mx-auto mt-5 flex max-w-[520px] items-center justify-center gap-2.5">
        <Select
          value={region}
          onChange={setRegion}
          aria-label="Region filter"
          className="min-w-0 flex-1"
          options={[
            { value: '', label: 'All Regions' },
            ...REGIONS.map((r) => ({ value: r, label: r })),
          ]}
        />

        <Select
          value={category}
          onChange={setCategory}
          aria-label="Category filter"
          className="min-w-0 flex-1"
          options={[
            { value: '', label: 'All Types' },
            { value: 'express', label: 'Express' },
            { value: 'postal', label: 'Postal' },
            { value: 'regional', label: 'Regional' },
          ]}
        />

        <span className="whitespace-nowrap text-[13px] font-medium text-muted">
          {filteredCount} carriers
        </span>
      </div>
    </section>
  )
}
