import type { Metadata } from 'next'
import Link from 'next/link'
import { TOOLS, CATEGORY_LABELS } from '@/shared/data/tools'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, itemListLd, collectionPageLd } from '@/lib/seo/jsonLd'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { TOOL_PREVIEWS } from '@/features/tools/components/ToolCardPreview'

const PAGE_TITLE = 'Free Shipping & Tracking Tools'
const PAGE_DESCRIPTION =
  'A growing set of free, instant tools for parcels and shipping — detect a carrier from a tracking number, validate formats, estimate transit times and plan holiday shipping deadlines.'

export const metadata: Metadata = buildPageMetadata({
  title: `${PAGE_TITLE} | Parceler`,
  description: PAGE_DESCRIPTION,
  path: '/tools',
  keywords: [
    'free shipping tools',
    'parcel tracking tools',
    'shipping calculator',
    'tracking number tools',
  ],
})

export default function ToolsPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbLd([{ name: 'Tools', path: '/tools' }])}
      />
      <JsonLd
        data={collectionPageLd({
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          path: '/tools',
          count: TOOLS.length,
        })}
      />
      <JsonLd
        data={itemListLd({
          path: '/tools',
          items: TOOLS.map((t) => ({
            name: t.name,
            path: `/tools/${t.slug}`,
          })),
        })}
      />

      <PageHero
        tag="Tools"
        title="Free shipping &"
        titleAccent="tracking tools"
        description={PAGE_DESCRIPTION}
        className="pb-10"
      />

      <Container size="lg" className="pb-20 sm:pb-28">
        <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {TOOLS.map((tool) => {
            const Preview = TOOL_PREVIEWS[tool.slug]
            return (
              <li key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
                >
                  <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xs">
                    {Preview ? <Preview /> : null}

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-light text-orange ring-1 ring-inset ring-orange/10">
                          {tool.icon}
                        </span>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-gray-400">
                          {CATEGORY_LABELS[tool.category]}
                        </span>
                      </div>

                      <h2 className="mt-4 text-[17px] font-bold leading-snug tracking-[-0.01em] text-navy">
                        {tool.name}
                      </h2>
                      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">
                        {tool.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                        <span className="text-[13px] font-semibold text-navy">
                          Open tool
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted">
                          <ArrowRightIcon className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </main>
  )
}
