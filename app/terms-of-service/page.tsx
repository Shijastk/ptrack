import type { Metadata } from 'next'
import { StarIcon } from '@/components/ui/Icons'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Terms of Service — Parceler',
  description:
    'Read the terms that govern your use of Parceler, our parcel tracking website and iOS application.',
  alternates: { canonical: '/terms-of-service' },
}

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        ariaLabel="Terms of Service"
        tag="Our Agreement"
        tagIcon={<StarIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Terms of"
        titleAccent="Service"
        description="These terms set out the rules for using Parceler. By using our website or app, you agree to the conditions below."
      />

      <section className="px-6 pb-24 pt-12">
        <div className="mx-auto max-w-[760px] text-[15px] leading-[1.8] text-muted">
          <p className="mb-10 text-sm font-semibold uppercase tracking-[1px] text-orange">
            Last updated: May 13, 2026
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            1. Acceptance of Terms
          </h2>
          <p className="mb-6">
            By accessing or using Parceler (the &quot;Service&quot;), you agree
            to be bound by these Terms of Service. If you do not agree, please
            do not use the Service. We may update these terms occasionally, and
            continued use after an update means you accept the revised terms.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            2. The Service
          </h2>
          <p className="mb-6">
            Parceler aggregates shipment status information from third party
            carriers and presents it in a single interface. You can use the
            Service without an account for quick lookups, or create an account
            to save and organize shipments. We strive to keep tracking results
            accurate and up to date, but the data is provided by carriers and
            we cannot guarantee its accuracy or completeness.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            3. Eligibility
          </h2>
          <p className="mb-6">
            You must be at least 13 years old to use Parceler. If you are
            using the Service on behalf of a business, you represent that you
            are authorized to bind that business to these terms.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            4. Acceptable Use
          </h2>
          <p className="mb-4">You agree not to:</p>
          <ul className="mb-6 list-disc space-y-2 pl-6">
            <li>
              Use the Service to track shipments you do not have permission to
              track.
            </li>
            <li>
              Attempt to scrape, reverse engineer, or interfere with the
              Service or any underlying carrier integration.
            </li>
            <li>
              Send automated traffic that exceeds normal human use, or build a
              competing product on top of our data.
            </li>
            <li>
              Use the Service for any unlawful purpose or in a way that harms
              other users.
            </li>
          </ul>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            5. Accounts
          </h2>
          <p className="mb-6">
            If you create an account, you are responsible for keeping your
            credentials safe and for all activity under your account. Notify us
            promptly if you suspect unauthorized access. We may suspend or
            terminate accounts that violate these terms.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            6. Intellectual Property
          </h2>
          <p className="mb-6">
            Parceler, our logo, the website, the app, and all related content
            are owned by us or our licensors and protected by intellectual
            property laws. You receive a limited, non-exclusive, non-
            transferable license to use the Service for its intended purpose.
            Tracking numbers and shipment data belong to their respective
            owners and carriers.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            7. Third Party Carriers
          </h2>
          <p className="mb-6">
            The Service depends on data provided by third party shipping
            carriers. We do not control carrier systems, delivery timelines, or
            the handling of your parcel. Any issue with the physical shipment
            must be resolved with the relevant carrier or sender.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            8. Disclaimer of Warranties
          </h2>
          <p className="mb-6">
            The Service is provided on an &quot;as is&quot; and &quot;as
            available&quot; basis. To the maximum extent permitted by law, we
            disclaim all warranties, express or implied, including
            merchantability, fitness for a particular purpose, and non-
            infringement. We do not warrant that the Service will be
            uninterrupted, error free, or that tracking data will be accurate.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            9. Limitation of Liability
          </h2>
          <p className="mb-6">
            To the maximum extent permitted by law, Parceler and its
            affiliates will not be liable for any indirect, incidental,
            special, or consequential damages, including lost profits, lost
            data, or business interruption, arising from your use of the
            Service. Our aggregate liability for any claim related to the
            Service will not exceed one hundred US dollars or the amount you
            paid us in the twelve months before the claim, whichever is
            greater.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            10. Termination
          </h2>
          <p className="mb-6">
            You may stop using the Service at any time. We may suspend or end
            your access if you breach these terms or if continuing the Service
            would expose us or other users to harm or legal risk. Sections that
            by their nature should survive termination will survive.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            11. Governing Law
          </h2>
          <p className="mb-6">
            These terms are governed by the laws of the jurisdiction in which
            Parceler operates, without regard to its conflict of law
            principles. Any disputes will be resolved in the courts of that
            jurisdiction unless a different forum is required by applicable
            consumer protection law.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            12. Contact
          </h2>
          <p className="mb-6">
            Questions about these terms? Contact us at{' '}
            <a
              href="mailto:support@parcelerapp.com"
              className="font-semibold text-orange hover:underline"
            >
              support@parcelerapp.com
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
