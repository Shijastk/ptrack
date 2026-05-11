// components/sections/OrderTracking.tsx
import { orderPlatforms } from '@/data/orderPlatforms'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ShoppingCartIcon } from '@/components/ui/Icons'

export const OrderTracking = () => {
  return (
    <section
      className="bg-white px-6 py-20"
      id="order-tracking"
      aria-labelledby="order-tracking-title"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Order Tracking"
          tagIcon={<ShoppingCartIcon width={14} height={14} strokeWidth="2.5" />}
          title="Track Orders from Top eCommerce Platforms"
          subtitle='No more "Where is my order?" anxiety. Track your purchases from major online marketplaces directly through Parceler and get real-time delivery updates.'
        />

        <div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {orderPlatforms.map((platform) => (
            <article
              key={platform.id}
              className="rounded-[20px] border border-border bg-[#F7F7F7] p-6"
              role="listitem"
            >
              <div className="mb-3.5 flex items-center gap-3.5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border"
                  style={{ background: platform.background }}
                >
                  {platform.logo}
                </div>
                <h3 className="text-[15px] font-bold leading-snug">
                  <a
                    href={platform.url}
                    className="text-navy transition-colors hover:text-orange"
                  >
                    {platform.name}
                  </a>
                </h3>
              </div>
              <p className="text-[13px] leading-[1.7] text-muted">
                {platform.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
