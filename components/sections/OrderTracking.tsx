import { orderPlatforms } from '@/data/orderPlatforms'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ShoppingCartIcon } from '@/components/ui/Icons'

export const OrderTracking = () => {
  return (
    <section
      className="bg-white px-6 py-20"
      id="order-tracking"
      aria-labelledby="order-tracking-title"
      data-reveal="up"
    >
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader
          tag="Order Tracking"
          tagIcon={<ShoppingCartIcon width={14} height={14} strokeWidth="2.5" />}
          title="Track Orders from Top eCommerce Platforms"
          subtitle='No more "Where is my order?" anxiety. Track orders from Amazon, AliExpress, Temu, SHEIN, eBay, Shopee and Flipkart — Parceler unifies every marketplace shipment into one real-time delivery timeline.'
        />

        <ul
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {orderPlatforms.map((platform) => (
            <li key={platform.id} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px]">
                {platform.logo}
              </div>
              <div>
                <h3 className="text-[15px] font-semibold leading-snug">
                  <a
                    href={platform.url}
                    className="text-navy transition-colors hover:text-orange"
                  >
                    {platform.name}
                  </a>
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.65] text-muted">
                  {platform.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
