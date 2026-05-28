import { Check } from 'lucide-react'
import { steps } from '@/shared/data/steps'

export const HowItWorks = () => {
  return (
    <section
      className="relative overflow-hidden bg-white px-6 py-24"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
            How it works
          </div>
          <h2
            id="how-title"
            className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-navy md:text-[44px]"
          >
            What&rsquo;s your order status?
          </h2>
        </div>

        <ol
          className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6"
          role="list"
        >
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1
            return (
              <li
                key={step.id}
                className="relative flex flex-col items-center px-2 text-center"
              >
                <div className="relative flex w-full items-center justify-center">
                  {i !== 0 && (
                    <span
                      aria-hidden
                      className="absolute right-1/2 top-1/2 mr-12 hidden h-px w-[calc(50%-3rem)] -translate-y-1/2 border-t border-dashed border-gray-300 md:block"
                    />
                  )}
                  {!isLast && (
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-1/2 ml-12 hidden h-px w-[calc(50%-3rem)] -translate-y-1/2 border-t border-dashed border-gray-300 md:block"
                    />
                  )}
                  <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-orange-light text-orange [&_svg]:h-9 [&_svg]:w-9">
                    {step.icon}
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-orange ring-4 ring-white">
                      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 text-[20px] font-semibold tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
