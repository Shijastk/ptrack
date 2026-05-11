// app/carriers/CarriersDirectory.tsx
'use client'

import Link from 'next/link'
import { useCallback, useMemo, useRef, useState } from 'react'
import {
  CARRIER_DIRECTORY,
  REGIONS,
  getInitials,
  isLightColor,
  type DirectoryCarrier,
} from '@/data/carriersDirectory'
import { popularCarriers } from '@/data/carriers'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils'
import {
  StarIcon,
  SearchIcon,
  SearchOffIcon,
  CloseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowRightIcon,
} from '@/components/ui/Icons'

const LOGO_MAP: Record<string, React.ReactNode> = Object.fromEntries(
  popularCarriers.filter((c) => c.logo).map((c) => [c.id, c.logo]),
)

const PER_PAGE = 20

export function CarriersDirectory() {
  const [searchQuery, setSearchQueryState] = useState('')
  const [region, setRegionState] = useState('')
  const [category, setCategoryState] = useState('')
  const [page, setPage] = useState(1)
  const gridRef = useRef<HTMLElement>(null)

  const setSearchQuery = useCallback((v: string) => {
    setSearchQueryState(v)
    setPage(1)
  }, [])
  const setRegion = useCallback((v: string) => {
    setRegionState(v)
    setPage(1)
  }, [])
  const setCategory = useCallback((v: string) => {
    setCategoryState(v)
    setPage(1)
  }, [])

  const filtered = useMemo(() => {
    let list = [...CARRIER_DIRECTORY]
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q),
      )
    }
    if (region) list = list.filter((c) => c.region === region)
    if (category) list = list.filter((c) => c.category === category)
    list.sort(
      (a, b) =>
        (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || a.name.localeCompare(b.name),
    )
    return list
  }, [searchQuery, region, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handlePageChange = useCallback((p: number) => {
    setPage(p)
    if (gridRef.current) {
      const top =
        gridRef.current.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [])

  const clearAll = useCallback(() => {
    setSearchQueryState('')
    setRegionState('')
    setCategoryState('')
    setPage(1)
  }, [])

  return (
    <div>
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        region={region}
        setRegion={setRegion}
        category={category}
        setCategory={setCategory}
        filteredCount={filtered.length}
      />

      <section
        ref={gridRef}
        className="min-h-[300px] bg-bg px-6 pb-12 pt-10 max-[600px]:px-4 max-[600px]:pb-10 max-[600px]:pt-7"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
            {paged.length === 0 ? (
              <EmptyState onClear={clearAll} />
            ) : (
              paged.map((carrier) => (
                <CarrierCard key={carrier.id} carrier={carrier} />
              ))
            )}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      <CtaSection />
    </div>
  )
}

interface HeroSectionProps {
  searchQuery: string
  onSearchChange: (v: string) => void
  region: string
  setRegion: (v: string) => void
  category: string
  setCategory: (v: string) => void
  filteredCount: number
}

function HeroSection({
  searchQuery,
  onSearchChange,
  region,
  setRegion,
  category,
  setCategory,
  filteredCount,
}: HeroSectionProps) {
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
              className="absolute right-3.5 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1 text-muted hover:bg-black/5 hover:text-navy"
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
        <FilterSelect value={region} onChange={setRegion} aria-label="Region filter">
          <option value="">All Regions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          value={category}
          onChange={setCategory}
          aria-label="Category filter"
        >
          <option value="">All Types</option>
          <option value="express">Express</option>
          <option value="postal">Postal</option>
          <option value="regional">Regional</option>
        </FilterSelect>

        <span className="whitespace-nowrap text-[13px] font-medium text-muted">
          {filteredCount} carriers
        </span>
      </div>
    </section>
  )
}

interface FilterSelectProps {
  value: string
  onChange: (v: string) => void
  children: React.ReactNode
  'aria-label'?: string
}

function FilterSelect({
  value,
  onChange,
  children,
  ...props
}: FilterSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="min-w-0 flex-1 cursor-pointer appearance-none rounded-[10px] border-[1.5px] border-border bg-white bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%226%22%20viewBox%3D%220%200%2010%206%22%3E%3Cpath%20fill%3D%22%2364748B%22%20d%3D%22M0%200h10L5%206z%22%2F%3E%3C%2Fsvg%3E')] bg-[right_12px_center] bg-no-repeat py-2.5 pl-3.5 pr-8 text-sm font-medium text-navy outline-none transition-colors focus:border-orange focus:shadow-[0_0_0_3px_rgba(249,115,22,0.12)]"
      {...props}
    >
      {children}
    </select>
  )
}

function CarrierCard({ carrier }: { carrier: DirectoryCarrier }) {
  const svgLogo = LOGO_MAP[carrier.id]
  const light = isLightColor(carrier.color)
  return (
    <Link
      href={`/carriers/${carrier.id}`}
      className="flex items-center gap-4 rounded-none px-3 py-3.5 text-inherit no-underline transition-colors hover:rounded-xl hover:bg-black/[0.04]"
    >
      {svgLogo ? (
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-border bg-white p-1.5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] [&_svg]:block [&_svg]:h-full [&_svg]:w-full">
          {svgLogo}
        </div>
      ) : (
        <div
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] text-[15px] font-extrabold tracking-tight shadow-[0_2px_6px_rgba(15,23,42,0.12)]"
          style={{ background: carrier.color, color: light ? '#0F172A' : '#fff' }}
        >
          {getInitials(carrier.name)}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-px">
        <div className="text-[15px] font-bold leading-snug text-navy">
          {carrier.name}
        </div>
        <div className="text-[13px] leading-snug text-muted">
          {carrier.country}
        </div>
        <div className="text-[13px] font-medium leading-snug text-orange">
          {carrier.name} Tracking
        </div>
      </div>
    </Link>
  )
}

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (p: number) => void
}

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const getPages = (): (number | '...')[] => {
    const pages: (number | '...')[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (page > 3) pages.push('...')
      const start = Math.max(2, page - 1)
      const end = Math.min(totalPages - 1, page + 1)
      for (let i = start; i <= end; i++) pages.push(i)
      if (page < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  return (
    <div className="mt-9 flex items-center justify-center gap-1">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-slate transition-colors hover:enabled:border-orange hover:enabled:text-orange disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeftIcon width={16} height={16} strokeWidth="2.5" />
      </button>

      {getPages().map((p, i) =>
        p === '...' ? (
          <span
            key={`d${i}`}
            className="flex h-9 w-9 items-center justify-center text-sm tracking-[2px] text-muted"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-sm font-semibold text-slate transition-all hover:border-orange hover:text-orange',
              p === page &&
                'border-navy bg-navy text-white hover:border-navy hover:text-white',
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-slate transition-colors hover:enabled:border-orange hover:enabled:text-orange disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRightIcon width={16} height={16} strokeWidth="2.5" />
      </button>
    </div>
  )
}

function EmptyState({ onClear }: { onClear: () => void }) {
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

function CtaSection() {
  return (
    <div className="border-t border-border bg-white px-6 py-12 text-center max-[600px]:px-4 max-[600px]:py-9">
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

