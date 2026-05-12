import type { DirectoryCarrier } from '@/features/carriers/data/carrierSource'
import { FEATURE_BULLETS } from '@/features/carriers/utils/featureBullets'
import { CheckIcon } from '@/components/ui/Icons'

export function WhyParceler({ carrier }: { carrier: DirectoryCarrier }) {
  return (
    <section className="border-t border-border bg-bg py-16" data-reveal="zoom">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="text-xs font-bold uppercase tracking-wider text-orange">
          Why Parceler
        </div>
        <h2 className="mt-2 max-w-2xl text-2xl font-extrabold text-navy md:text-3xl">
          What you get when you track {carrier.name} here
        </h2>

        <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_BULLETS.map((line) => (
            <li key={line} className="flex items-start gap-3 text-sm leading-6 text-slate">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-orange" strokeWidth="3" />
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
