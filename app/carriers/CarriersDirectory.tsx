'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import type { DirectoryCarrier } from '@/features/carriers/data/carrierDirectory'
import { DirectoryHero } from '@/components/sections/carriers/DirectoryHero'
import { CarrierCard } from '@/components/sections/carriers/CarrierCard'
import { DirectoryPagination } from '@/components/sections/carriers/DirectoryPagination'
import { DirectoryEmptyState } from '@/components/sections/carriers/DirectoryEmptyState'
import { DirectoryCTA } from '@/components/sections/carriers/DirectoryCTA'

const PER_PAGE = 20

export function CarriersDirectory({
  carriers,
}: {
  carriers: DirectoryCarrier[]
}) {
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
    let list = [...carriers]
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
  }, [carriers, searchQuery, region, category])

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
      <DirectoryHero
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
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
            {paged.length === 0 ? (
              <DirectoryEmptyState onClear={clearAll} />
            ) : (
              paged.map((carrier) => (
                <CarrierCard key={carrier.id} carrier={carrier} />
              ))
            )}
          </div>

          <DirectoryPagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      <DirectoryCTA />
    </div>
  )
}
