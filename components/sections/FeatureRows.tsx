import { featurePageRows } from '@/shared/data/featurePageRows'
import { cn } from '@/shared/utils/cn'

export const FeatureRows = () => {
  return (
    <>
      {featurePageRows.map((row, i) => {
        const reversed = i % 2 === 1
        return (
          <section
            key={row.id}
            id={row.id}
            className={cn('px-6 py-16', i % 2 === 0 && 'bg-bg')}
            aria-labelledby={`${row.id}-title`}
            data-reveal={reversed ? 'right' : 'left'}
          >
            <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn('w-full', reversed && 'lg:order-2')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.image}
                  alt={row.placeholderCaption}
                  loading="lazy"
                  className="block aspect-[4/3] h-auto w-full rounded-[20px] border border-border object-cover shadow-sm"
                />
              </div>

              <div className={cn(reversed && 'lg:order-1')}>
                <div className="mb-3.5 inline-block text-xs font-bold uppercase tracking-wider text-orange">
                  {row.tag}
                </div>
                <h2
                  id={`${row.id}-title`}
                  className="mb-4 text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.18] tracking-[-0.6px] text-navy text-balance"
                >
                  {row.title}
                </h2>
                <p className="mb-5 text-base leading-[1.7] text-muted">
                  {row.description}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {row.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-7 text-sm font-medium leading-snug text-slate before:absolute before:left-0 before:top-0.5 before:h-[18px] before:w-[18px] before:rounded-full before:bg-orange-light before:bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23F97316%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%2220%206%209%2017%204%2012%22%2F%3E%3C%2Fsvg%3E')] before:bg-center before:bg-no-repeat before:content-['']"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
