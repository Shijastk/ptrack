// components/sections/HowItWorks.tsx
import { steps } from '@/data/steps'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StarIcon } from '@/components/ui/Icons'

export const HowItWorks = () => {
  return (
    <section
      className="bg-bg px-6 py-20"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Simple Process"
          tagIcon={<StarIcon width={14} height={14} />}
          title="How Parceler Works"
          subtitle="Track any shipment in three simple steps — no account required for quick lookups."
        />

        <div
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3"
          role="list"
        >
          {steps.map((step) => (
            <article
              key={step.id}
              className="rounded-[20px] border border-border bg-[#F7F7F7] p-8"
              role="listitem"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl">
                  <span className="block h-6 w-6 text-orange [&_svg]:h-6 [&_svg]:w-6">
                    {step.icon}
                  </span>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full text-lg font-medium text-orange">
                  {step.id}
                </div>
              </div>

              <h3 className="mb-2.5 mt-5 text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
