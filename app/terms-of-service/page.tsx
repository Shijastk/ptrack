import Link from 'next/link'
import {
  CheckCircleIcon,
  InfoIcon,
  LightningIcon,
  StarIcon,
} from '@/components/ui/Icons'
import { PageHero } from '@/components/ui/PageHero'
import { LegalToc, type TocItem } from '@/components/legal/LegalToc'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { webPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Read the terms that govern your use of Parceler, our parcel tracking website and iOS application.'

export const metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: DESCRIPTION,
  path: '/terms-of-service',
})

const LAST_UPDATED = 'May 13, 2026'

const sections: (TocItem & { content: React.ReactNode })[] = [
  {
    id: 'acceptance',
    label: 'Acceptance of Terms',
    content: (
      <p>
        By accessing or using Parceler (the &quot;Service&quot;), you agree to
        be bound by these Terms of Service. If you do not agree, please do not
        use the Service. We may update these terms occasionally, and continued
        use after an update means you accept the revised terms.
      </p>
    ),
  },
  {
    id: 'the-service',
    label: 'The Service',
    content: (
      <p>
        Parceler aggregates shipment status information from third party
        carriers and presents it in a single interface. You can use the Service
        without an account for quick lookups, or create an account to save and
        organize shipments. We strive to keep tracking results accurate and up
        to date, but the data is provided by carriers and we cannot guarantee
        its accuracy or completeness.
      </p>
    ),
  },
  {
    id: 'eligibility',
    label: 'Eligibility',
    content: (
      <p>
        You must be at least 13 years old to use Parceler. If you are using
        the Service on behalf of a business, you represent that you are
        authorized to bind that business to these terms.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    label: 'Acceptable Use',
    content: (
      <>
        <p>You agree not to:</p>
        <ul className="mt-4 space-y-3">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Use the Service to track shipments you do not have permission to
              track.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Attempt to scrape, reverse engineer, or interfere with the
              Service or any underlying carrier integration.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Send automated traffic that exceeds normal human use, or build a
              competing product on top of our data.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Use the Service for any unlawful purpose or in a way that harms
              other users.
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'accounts',
    label: 'Accounts',
    content: (
      <p>
        If you create an account, you are responsible for keeping your
        credentials safe and for all activity under your account. Notify us
        promptly if you suspect unauthorized access. We may suspend or
        terminate accounts that violate these terms.
      </p>
    ),
  },
  {
    id: 'intellectual-property',
    label: 'Intellectual Property',
    content: (
      <p>
        Parceler, our logo, the website, the app, and all related content are
        owned by us or our licensors and protected by intellectual property
        laws. You receive a limited, non-exclusive, non-transferable license to
        use the Service for its intended purpose. Tracking numbers and shipment
        data belong to their respective owners and carriers.
      </p>
    ),
  },
  {
    id: 'third-party-carriers',
    label: 'Third Party Carriers',
    content: (
      <p>
        The Service depends on data provided by third party shipping carriers.
        We do not control carrier systems, delivery timelines, or the handling
        of your parcel. Any issue with the physical shipment must be resolved
        with the relevant carrier or sender.
      </p>
    ),
  },
  {
    id: 'disclaimer',
    label: 'Disclaimer of Warranties',
    content: (
      <p className="flex items-start gap-3 border-l-2 border-orange pl-4 text-slate">
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
        <span>
          The Service is provided on an &quot;as is&quot; and &quot;as
          available&quot; basis. To the maximum extent permitted by law, we
          disclaim all warranties, express or implied, including
          merchantability, fitness for a particular purpose, and non-
          infringement. We do not warrant that the Service will be
          uninterrupted, error free, or that tracking data will be accurate.
        </span>
      </p>
    ),
  },
  {
    id: 'limitation-of-liability',
    label: 'Limitation of Liability',
    content: (
      <p>
        To the maximum extent permitted by law, Parceler and its affiliates
        will not be liable for any indirect, incidental, special, or
        consequential damages, including lost profits, lost data, or business
        interruption, arising from your use of the Service. Our aggregate
        liability for any claim related to the Service will not exceed one
        hundred US dollars or the amount you paid us in the twelve months
        before the claim, whichever is greater.
      </p>
    ),
  },
  {
    id: 'termination',
    label: 'Termination',
    content: (
      <p>
        You may stop using the Service at any time. We may suspend or end your
        access if you breach these terms or if continuing the Service would
        expose us or other users to harm or legal risk. Sections that by their
        nature should survive termination will survive.
      </p>
    ),
  },
  {
    id: 'governing-law',
    label: 'Governing Law',
    content: (
      <p>
        These terms are governed by the laws of the jurisdiction in which
        Parceler operates, without regard to its conflict of law principles.
        Any disputes will be resolved in the courts of that jurisdiction
        unless a different forum is required by applicable consumer protection
        law.
      </p>
    ),
  },
]

const promises = [
  { icon: CheckCircleIcon, label: 'Plain-language terms' },
  { icon: LightningIcon, label: 'Free for quick lookups' },
  { icon: StarIcon, label: 'Cancel your account any time' },
]

export default function TermsOfServicePage() {
  const tocItems: TocItem[] = sections.map(({ id, label }) => ({ id, label }))

  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Terms of Service',
          description: DESCRIPTION,
          path: '/terms-of-service',
        })}
      />
      <PageHero
        ariaLabel="Terms of Service"
        tag="Our Agreement"
        tagIcon={<StarIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Terms of"
        titleAccent="Service"
        description="These terms set out the rules for using Parceler. By using our website or app, you agree to the conditions below."
      >
        <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-green" />
          Last updated <span className="text-navy">{LAST_UPDATED}</span>
        </div>

        <ul className="mx-auto mt-8 flex max-w-[760px] flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate">
          {promises.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 text-orange" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="px-6 pb-24 pt-16">
        <div className="mx-auto grid max-w-[1100px] gap-x-16 gap-y-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <LegalToc items={tocItems} />
            </div>
          </aside>

          <main className="min-w-0 max-w-[720px]">
            <div className="text-[15px] leading-[1.8] text-slate">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-t border-border first:border-t-0 first:pt-0 pt-10 pb-2"
                >
                  <div className="mb-5 flex items-baseline gap-3">
                    <span className="text-xs font-semibold tabular-nums text-orange">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight text-navy">
                      {section.label}
                    </h2>
                  </div>
                  <div className="text-[15px] leading-[1.8] text-slate">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-16 border-t border-border pt-8 text-center text-xs text-muted">
              See also our{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-navy hover:text-orange"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </main>
        </div>
      </section>
    </>
  )
}
