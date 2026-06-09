export type ComparisonRow = {
  label: string
  parceler: 'yes' | 'no' | string
  carrier: 'yes' | 'no' | string
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Live tracking', parceler: 'yes', carrier: 'yes' },
  { label: 'Multiple carriers in one place', parceler: 'yes', carrier: 'no' },
  { label: 'Cross-border handoff stitching', parceler: 'yes', carrier: 'no' },
  { label: 'Push & email notifications', parceler: 'yes', carrier: 'Limited' },
  { label: 'Tracking translated to your language', parceler: 'yes', carrier: 'no' },
  { label: 'Public API for sellers', parceler: 'yes', carrier: 'Varies' },
  { label: 'Branded post-purchase pages', parceler: 'yes', carrier: 'no' },
]
