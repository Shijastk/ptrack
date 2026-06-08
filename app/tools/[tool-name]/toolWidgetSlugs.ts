// Slugs of tools that ship an interactive widget. Kept in a plain (server-safe)
// module — NOT in ToolWidgets.tsx, which is a `'use client'` boundary. A value
// imported from a client module into a server component arrives as a client
// reference proxy, not the real Set, so `.has()` would blow up at runtime.
//
// Keep this list in sync with the WIDGETS map in ToolWidgets.tsx. Tools absent
// here are content-only (e.g. reference guides) and render without a widget card.
export const TOOL_WIDGET_SLUGS: ReadonlySet<string> = new Set<string>([
  'tracking-number-format-detector',
  'transit-time-estimator',
  'dimensional-weight-calculator',
  'shipping-currency-converter',
  'customs-duty-calculator',
  'hs-code-lookup',
  'shipping-cost-estimator',
])
