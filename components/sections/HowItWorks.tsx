import { steps } from '@/shared/data/steps'

export const HowItWorks = () => {
  return (
    <section
      className="relative overflow-hidden bg-white px-6 py-24"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
            How it works
          </div>
          <h2
            id="how-title"
            className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-navy md:text-[44px]"
          >
            From tracking number to live status
            <br />
            <span className="text-muted">in three steps.</span>
          </h2>
        </div>

        <ol
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
          role="list"
        >
          {steps.map((step, i) => (
            <li
              key={step.id}
              className="group relative overflow-hidden rounded-[14px] bg-white p-7 transition-all duration-300 hover:border-orange/30"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute right-5 top-5 select-none text-[88px] font-bold leading-none text-gray-100 transition-colors duration-300 group-hover:text-orange-light"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-orange-light text-orange transition-colors duration-300  [&_svg]:h-[22px] [&_svg]:w-[22px]">
                {step.icon}
              </div> */}

              <div className="relative mt-7 flex items-center gap-2">
                <span className="h-px w-6 bg-orange" />
                {/* <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                  Step {String(i + 1).padStart(2, '0')}
                </span> */}
              </div>

              <h3 className="relative mt-3 text-[18px] font-semibold tracking-tight text-navy">
                {step.title}
              </h3>
              <p className="relative mt-2 text-[14px] leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
