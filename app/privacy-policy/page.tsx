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
  'Learn how Parceler collects, uses, and protects your information when you track parcels with our service.'

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: DESCRIPTION,
  path: '/privacy-policy',
})

const LAST_UPDATED = 'May 13, 2026'

const sections: (TocItem & { content: React.ReactNode })[] = [
  {
    id: 'introduction',
    label: 'Introduction',
    content: (
      <p>
        Parceler (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) provides a
        parcel tracking service that lets you monitor shipments from 3,200+
        carriers worldwide. This Privacy Policy explains what information we
        collect, how we use it, and the choices you have when you use our
        website and iOS application.
      </p>
    ),
  },
  {
    id: 'information-we-collect',
    label: 'Information We Collect',
    content: (
      <>
        <p>
          We only collect the information needed to provide tracking and
          improve the service:
        </p>
        <ul className="mt-4 space-y-3">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              <strong className="text-navy">Tracking data</strong> — the
              tracking numbers and carrier names you enter to look up
              shipments.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              <strong className="text-navy">Device information</strong> —
              anonymous identifiers, app version, operating system, and crash
              reports used to keep the app stable.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              <strong className="text-navy">Usage analytics</strong> —
              aggregated information about which features are used most often,
              with no personal identifiers attached.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              <strong className="text-navy">Optional account details</strong>{' '}
              — if you choose to save shipments to an account, the email
              address you provide.
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    label: 'How We Use Your Information',
    content: (
      <>
        <p>We use the data we collect to:</p>
        <ul className="mt-4 space-y-3">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>Fetch live status updates from carrier networks.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>Send you delivery notifications you have opted in to.</span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Diagnose problems and improve the reliability of the app.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            <span>
              Communicate important service updates such as outages or policy
              changes.
            </span>
          </li>
        </ul>
        <p className="mt-6 flex items-start gap-3 border-l-2 border-orange pl-4 text-slate">
          <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
          <span>
            <strong className="text-navy">We do not sell</strong> your personal
            information to third parties, and we never use your tracking
            history for advertising.
          </span>
        </p>
      </>
    ),
  },
  {
    id: 'sharing-with-carriers',
    label: 'Sharing With Carriers',
    content: (
      <p>
        When you request tracking updates, we send the tracking number you
        entered to the relevant carrier so it can return the latest status.
        Carriers handle that information under their own privacy practices. We
        share the minimum data needed to complete the lookup.
      </p>
    ),
  },
  {
    id: 'data-retention',
    label: 'Data Retention',
    content: (
      <p>
        Quick lookups are kept only for as long as needed to return a result.
        Tracking numbers saved to an account remain available until you remove
        them or delete your account. Anonymous analytics may be retained in
        aggregate form for service improvement.
      </p>
    ),
  },
  {
    id: 'security',
    label: 'Security',
    content: (
      <p>
        We use industry-standard encryption in transit and at rest, follow the
        principle of least privilege for internal access, and review our
        security practices regularly. No system is perfectly secure, but we
        work continuously to protect your data.
      </p>
    ),
  },
  {
    id: 'your-rights',
    label: 'Your Rights',
    content: (
      <p>
        Depending on where you live, you may have the right to access, correct,
        export, or delete the personal information we hold about you. You can
        exercise these rights by contacting us at the address below. We will
        respond within the timeframe required by applicable law.
      </p>
    ),
  },
  {
    id: 'children',
    label: 'Children',
    content: (
      <p>
        Parceler is not directed to children under 13, and we do not knowingly
        collect information from them. If you believe a child has provided us
        with personal information, please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    label: 'Changes to This Policy',
    content: (
      <p>
        We may update this Privacy Policy from time to time. When we make
        material changes we will update the &quot;Last updated&quot; date and,
        where appropriate, notify you in the app or by email.
      </p>
    ),
  },
  // {
  //   id: 'contact',
  //   label: 'Contact Us',
  //   content: (
  //     <p>
  //       Questions about this policy or your data? Reach our team at{' '}
  //       <a
  //         href="mailto:support@parcelerapp.com"
  //         className="font-semibold text-orange hover:underline"
  //       >
  //         support@parcelerapp.com
  //       </a>
  //       .
  //     </p>
  //   ),
  // },
]

const promises = [
  { icon: CheckCircleIcon, label: 'We never sell your data' },
  { icon: LightningIcon, label: 'Encrypted in transit and at rest' },
  { icon: StarIcon, label: 'You can access, export, or delete anytime' },
]

export default function PrivacyPolicyPage() {
  const tocItems: TocItem[] = sections.map(({ id, label }) => ({ id, label }))

  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Privacy Policy',
          description: DESCRIPTION,
          path: '/privacy-policy',
        })}
      />
      <PageHero
        ariaLabel="Privacy Policy"
        tag="Your Privacy Matters"
        tagIcon={<StarIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Privacy"
        titleAccent="Policy"
        description="We respect your privacy and are committed to protecting the data you share with us while tracking your parcels."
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
                href="/terms-of-service"
                className="font-semibold text-navy hover:text-orange"
              >
                Terms of Service
              </Link>
              .
            </p>
          </main>
        </div>
      </section>
    </>
  )
}
