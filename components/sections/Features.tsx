import { features } from '@/shared/data/features'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { cn } from '@/shared/utils/cn'
import { LightningIcon } from '@/components/ui/Icons'

export const Features = () => {
  return (
    <section
      className="px-6 py-20"
      id="features"
      aria-labelledby="features-title"
      data-reveal="up"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Why Parceler"
          tagIcon={<LightningIcon width={14} height={14} />}
          title="Everything You Need to Stay on Top of Deliveries"
          subtitle="Built for shoppers, businesses, and anyone who ships or receives packages regularly."
        />

        <div
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2"
          role="list"
        >
          {features.map((feature) => (
            <article
              key={feature.id}
              className={cn(
                'flex items-start gap-5 rounded-[20px] border border-border bg-bg p-8',
                feature.featured &&
                  'flex-col items-start gap-5 border-transparent bg-navy text-white md:col-span-2 md:flex-row md:items-center md:gap-10'
              )}
              role="listitem"
            >
              <div
                className={cn(
                  'flex h-[52px] min-w-[52px] items-center justify-center rounded-2xl text-orange [&_svg]:h-[26px] [&_svg]:w-[26px]',
                  feature.featured &&
                    'h-16 min-w-16 [&_svg]:h-8 [&_svg]:w-8'
                )}
              >
                {feature.icon}
              </div>

              <div>
                <h3
                  className={cn(
                    'mb-2 text-[17px] font-bold text-navy',
                    feature.featured && 'text-[22px] text-white'
                  )}
                >
                  {feature.title}
                </h3>
                <p
                  className={cn(
                    'text-sm leading-relaxed text-muted',
                    feature.featured && 'text-[15px] text-[#94A3B8]'
                  )}
                >
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
