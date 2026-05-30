// Light, client-safe carrier types + display helpers.
//
// This module deliberately does NOT import carriers.json. The full 2 MB dataset
// lives in carrierSource.ts (server/build only). Client components import the
// types, region/category constants and pure display helpers from here so the raw
// dataset never ends up in the browser bundle.

export type CarrierCategory = 'express' | 'postal' | 'regional'

export interface DirectoryCarrier {
  id: string
  name: string
  country: string
  region: string
  category: CarrierCategory
  popular: boolean
  domain?: string
  color?: string
  accent?: string
  description?: string
  logoUrl?: string
  website?: string
  tel?: string
  numericId?: string
}

export const REGIONS: string[] = [
  'North America',
  'Europe',
  'Asia',
  'Middle East & Africa',
  'South America',
  'Oceania',
]

export const CATEGORY_LABELS: Record<CarrierCategory, string> = {
  express: 'Express Couriers',
  postal: 'Postal Services',
  regional: 'Regional Carriers',
}

export function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim()
  if (clean.length <= 4 && !clean.includes(' ')) return clean
  const words = clean.split(/\s+/)
  if (words.length === 1) return clean.slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

export function isLightColor(hex: string): boolean {
  const h = String(hex).replace('#', '')
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h.padEnd(6, '0')
  const n = parseInt(x.slice(0, 6), 16)
  if (isNaN(n)) return true
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return r * 299 + g * 587 + b * 114 > 148000
}
