import type { Metadata } from 'next'
import { StarIcon } from '@/components/ui/Icons'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Privacy Policy — Parceler',
  description:
    'Learn how Parceler collects, uses, and protects your information when you track parcels with our service.',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        ariaLabel="Privacy Policy"
        tag="Your Privacy Matters"
        tagIcon={<StarIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Privacy"
        titleAccent="Policy"
        description="We respect your privacy and are committed to protecting the data you share with us while tracking your parcels."
      />

      <section className="px-6 pb-24 pt-12">
        <div className="mx-auto max-w-[760px] text-[15px] leading-[1.8] text-muted">
          <p className="mb-10 text-sm font-semibold uppercase tracking-[1px] text-orange">
            Last updated: May 13, 2026
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            1. Introduction
          </h2>
          <p className="mb-6">
            Parceler (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
            provides a parcel tracking service that lets you monitor shipments
            from 3,200+ carriers worldwide. This Privacy Policy explains what
            information we collect, how we use it, and the choices you have
            when you use our website and iOS application.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            2. Information We Collect
          </h2>
          <p className="mb-4">
            We only collect the information needed to provide tracking and
            improve the service:
          </p>
          <ul className="mb-6 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-navy">Tracking data</strong> — the
              tracking numbers and carrier names you enter to look up shipments.
            </li>
            <li>
              <strong className="text-navy">Device information</strong> —
              anonymous identifiers, app version, operating system, and crash
              reports used to keep the app stable.
            </li>
            <li>
              <strong className="text-navy">Usage analytics</strong> —
              aggregated information about which features are used most often,
              with no personal identifiers attached.
            </li>
            <li>
              <strong className="text-navy">Optional account details</strong>{' '}
              — if you choose to save shipments to an account, the email
              address you provide.
            </li>
          </ul>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            3. How We Use Your Information
          </h2>
          <p className="mb-4">We use the data we collect to:</p>
          <ul className="mb-6 list-disc space-y-2 pl-6">
            <li>Fetch live status updates from carrier networks.</li>
            <li>Send you delivery notifications you have opted in to.</li>
            <li>Diagnose problems and improve the reliability of the app.</li>
            <li>
              Communicate important service updates such as outages or policy
              changes.
            </li>
          </ul>
          <p className="mb-6">
            We do not sell your personal information to third parties, and we
            never use your tracking history for advertising.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            4. Sharing With Carriers
          </h2>
          <p className="mb-6">
            When you request tracking updates, we send the tracking number you
            entered to the relevant carrier so it can return the latest status.
            Carriers handle that information under their own privacy practices.
            We share the minimum data needed to complete the lookup.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            5. Data Retention
          </h2>
          <p className="mb-6">
            Quick lookups are kept only for as long as needed to return a
            result. Tracking numbers saved to an account remain available until
            you remove them or delete your account. Anonymous analytics may be
            retained in aggregate form for service improvement.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            6. Security
          </h2>
          <p className="mb-6">
            We use industry-standard encryption in transit and at rest, follow
            the principle of least privilege for internal access, and review
            our security practices regularly. No system is perfectly secure,
            but we work continuously to protect your data.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            7. Your Rights
          </h2>
          <p className="mb-6">
            Depending on where you live, you may have the right to access,
            correct, export, or delete the personal information we hold about
            you. You can exercise these rights by contacting us at the address
            below. We will respond within the timeframe required by applicable
            law.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            8. Children
          </h2>
          <p className="mb-6">
            Parceler is not directed to children under 13, and we do not
            knowingly collect information from them. If you believe a child has
            provided us with personal information, please contact us and we
            will delete it.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            9. Changes to This Policy
          </h2>
          <p className="mb-6">
            We may update this Privacy Policy from time to time. When we make
            material changes we will update the &quot;Last updated&quot; date
            and, where appropriate, notify you in the app or by email.
          </p>

          <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
            10. Contact Us
          </h2>
          <p className="mb-6">
            Questions about this policy or your data? Reach our team at{' '}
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
