import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import { COMPARISON_ROWS } from '@/features/carriers/utils/comparisonRows'
import { CheckIcon } from '@/components/ui/Icons'

function ComparisonCell({ value, accent = false }: { value: string; accent?: boolean }) {
  if (value === 'yes') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-semibold ${accent ? 'text-orange' : 'text-green'}`}
      >
        <CheckIcon className="h-4 w-4" strokeWidth="2.5" />
        Yes
      </span>
    )
  }
  if (value === 'no') {
    return (
      <span className="inline-flex items-center gap-1.5 text-muted">
        <span className="inline-block h-[2px] w-3 rounded bg-muted" />
        No
      </span>
    )
  }
  return <span className="text-muted">{value}</span>
}

export function ComparisonTable({ carrier }: { carrier: DirectoryCarrier }) {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-20" data-reveal="right">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
        <div className="md:sticky md:top-24">
          <div className="text-xs font-bold uppercase tracking-wider text-orange">
            Side by side
          </div>
          <h2 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">
            Parceler vs. {carrier.name}&apos;s native tracking
          </h2>
          <p className="mt-3 text-muted">
            The carrier&apos;s own site shows the data they own. Parceler unifies every leg —
            including the partner handoff at the border — and adds tools the carrier
            doesn&apos;t.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-bg text-left text-xs font-bold uppercase tracking-wider text-muted">
                <th className="px-5 py-3 font-bold">Feature</th>
                <th className="px-5 py-3 font-bold text-orange">Parceler</th>
                <th className="px-5 py-3 font-bold">{carrier.name}</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < COMPARISON_ROWS.length - 1 ? 'border-b border-border' : ''}
                >
                  <td className="px-5 py-3 font-medium text-navy">{row.label}</td>
                  <td className="px-5 py-3">
                    <ComparisonCell value={row.parceler} accent />
                  </td>
                  <td className="px-5 py-3">
                    <ComparisonCell value={row.carrier} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
