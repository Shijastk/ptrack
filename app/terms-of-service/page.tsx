import Link from 'next/link'
import { InfoIcon } from '@/components/ui/Icons'
import { LegalShell } from '@/components/legal/LegalShell'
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

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Terms of Service',
          description: DESCRIPTION,
          path: '/terms-of-service',
        })}
      />
      <LegalShell title="Terms of Service" lastUpdated={LAST_UPDATED}>
        <p>
            These Terms of Service (hereinafter called &quot;These Terms&quot;)
            set out the agreement between you and Parceler for the use of our
            parcel tracking website and iOS application, which we refer to
            together as the &quot;Service&quot;. By{' '}
            <strong>accessing or using</strong> the Service, you agree to be bound
            by These Terms. If you do not agree with them, the right thing to do is
            simply not to use the Service. From time to time we may update These
            Terms, and continuing to use Parceler after a change means you accept
            the revised version.
          </p>

          <h2>Definitions</h2>
          <p>A few words mean something specific throughout These Terms:</p>
          <ul>
            <li>
              <strong>&quot;Service&quot;</strong> &mdash; the Parceler website,
              iOS application, and any related features we make available.
            </li>
            <li>
              <strong>&quot;Content&quot;</strong> &mdash; text, data, tracking
              results, graphics, and other material that appears in or through the
              Service.
            </li>
            <li>
              <strong>&quot;Carrier&quot;</strong> &mdash; a third-party shipping
              or logistics provider whose status data we display.
            </li>
            <li>
              <strong>&quot;You&quot;</strong> &mdash; the individual or
              organization using the Service.
            </li>
          </ul>

          <h2>What Parceler Is</h2>
          <p>
            Parceler gathers shipment status information from third-party carriers
            and presents it in a single, tidy interface. You can use it without an
            account for quick one-off lookups, or you can create an account to save
            and organize the shipments you care about. We work hard to keep
            tracking results accurate and current, but the underlying data comes
            from the carriers themselves, so we <strong>cannot guarantee</strong>{' '}
            that it is always complete or correct.
          </p>

          <h2>Eligibility</h2>
          <p>
            You need to be at least <strong>13 years old</strong> to use Parceler.
            If you are using the Service on behalf of a business, you represent
            that you have the authority to bind that business to These Terms.
          </p>

          <h2>Acceptable Use</h2>
          <p>We ask that you use Parceler in good faith. You agree not to:</p>
          <ul>
            <li>
              Track shipments you do not have permission to track.
            </li>
            <li>
              Attempt to scrape, reverse engineer, or otherwise interfere with the
              Service or the carrier integrations that power it.
            </li>
            <li>
              Send automated traffic that exceeds normal human use, or build a
              competing product on top of our data.
            </li>
            <li>
              Use the Service for any unlawful purpose or in a way that harms other
              people who rely on Parceler.
            </li>
          </ul>

          <h2>Your Account</h2>
          <p>
            If you create an account, you are responsible for keeping your
            credentials safe and for everything that happens under it. Let us know
            promptly if you suspect someone has gained access without your
            permission. We reserve the right to suspend or close accounts that
            break These Terms.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            Parceler, our logo, the website, the app, and all the content tied to
            them are owned by us or by our licensors and are protected by
            intellectual property law. What you receive is a{' '}
            <strong>limited, non-exclusive, non-transferable</strong> license to
            use the Service for its intended purpose. The tracking numbers and
            shipment data themselves belong to their respective owners and
            carriers, not to us.
          </p>

          <h2>License and Restrictions</h2>
          <p>
            Subject to These Terms, we grant you a limited license to access and
            use the Service for your own personal or internal business purposes. In
            return, you agree not to copy, modify, distribute, sell, or lease any
            part of the Service, not to remove any proprietary notices, and not to
            use the Service to develop a competing product. Any rights not expressly
            granted to you are <strong>reserved by us</strong>.
          </p>

          <h2>User Content and Feedback</h2>
          <p>
            If you send us suggestions, ideas, or other feedback about the Service,
            you give us the right to use it freely, without obligation to you, to
            improve Parceler. You keep ownership of anything you submit, but you
            grant us the permissions we need to operate the Service &mdash; for
            example, to store the shipments you save to your account.
          </p>

          <h2>Subscriptions and Fees</h2>
          <p>
            Core tracking on Parceler is free. If we offer paid features in the
            future, the price, billing cycle, and renewal terms will be shown to
            you <strong>before</strong> you are charged, and any purchases made
            through the App Store are also subject to Apple&rsquo;s terms. Unless
            the law says otherwise, fees already paid are non-refundable. We will
            give you reasonable notice before changing the price of a feature you
            are subscribed to.
          </p>

          <h2>Third-Party Carriers</h2>
          <p>
            The Service lives or dies on data supplied by third-party shipping
            carriers. We do not control carrier systems, delivery timelines, or how
            your parcel is handled along the way. If something goes wrong with the
            physical shipment, that is a matter to take up with the relevant
            carrier or with whoever sent the package.
          </p>

          <h2>Disclaimer of Warranties</h2>
          <div className="legal-callout">
            <InfoIcon className="h-5 w-5" aria-hidden="true" />
            <p>
              The Service is provided on an &quot;<strong>as is</strong>&quot; and
              &quot;<strong>as available</strong>&quot; basis. To the maximum
              extent permitted by law, we disclaim all warranties, whether express
              or implied, including merchantability, fitness for a particular
              purpose, and non-infringement. We do not warrant that the Service
              will be uninterrupted or error free, or that the tracking data it
              shows will always be accurate.
            </p>
          </div>

          <h2>Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Parceler and its affiliates
            will not be liable for any indirect, incidental, special, or
            consequential damages &mdash; lost profits, lost data, business
            interruption, and the like &mdash; arising from your use of the
            Service. Our aggregate liability for any claim connected to the Service
            will not exceed <strong>one hundred US dollars</strong>, or the amount
            you paid us in the twelve months before the claim, whichever happens to
            be greater.
          </p>

          <h2>Indemnification</h2>
          <p>
            You agree to defend and hold harmless Parceler and its affiliates from
            any claims, losses, or expenses &mdash; including reasonable legal fees
            &mdash; that arise out of your misuse of the Service, your breach of
            These Terms, or your violation of the rights of another person. We will
            let you know promptly of any such claim and may participate in the
            defense with our own counsel.
          </p>

          <h2>Changes to the Service</h2>
          <p>
            Parceler is always evolving. We may add, change, or remove features,
            and we may suspend the Service for maintenance or for reasons outside
            our control. Where a change is significant, we will try to give you
            reasonable notice, but we are not obligated to keep any particular
            feature available forever.
          </p>

          <h2>Termination</h2>
          <p>
            You are free to stop using the Service whenever you like. For our part,
            we may suspend or end your access if you breach These Terms, or if
            keeping the Service running for you would expose us or other users to
            harm or legal risk. The sections that by their nature ought to outlive
            the agreement will continue to apply after it ends.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms are governed by the laws of the jurisdiction in which
            Parceler operates, without regard to its conflict-of-law principles.
            Any disputes will be settled in the courts of that jurisdiction, unless
            a different forum is required by applicable consumer protection law. You
            can also read our{' '}
            <Link href="/privacy-policy">Privacy Policy</Link> to understand how we
            handle your data.
          </p>

          <h2>Dispute Resolution</h2>
          <p>
            If a dispute arises, we ask that you contact us first so we can try to
            resolve it informally &mdash; most issues can be sorted out with a
            simple conversation. If that does not work, any unresolved dispute will
            be handled in the courts identified above, on an{' '}
            <strong>individual basis</strong>, and you agree not to bring a claim as
            part of a class or representative action, except where applicable law
            does not allow such a waiver.
          </p>

          <h2>Force Majeure</h2>
          <p>
            We are not responsible for failures or delays caused by events beyond
            our reasonable control &mdash; including outages at carriers or cloud
            providers, natural disasters, strikes, or government action. When such
            an event passes, we will resume normal service as soon as we reasonably
            can.
          </p>

          <h2>General Terms</h2>
          <p>
            If any part of These Terms is found unenforceable, the rest stays in
            effect. Our failure to enforce a provision is not a waiver of our right
            to do so later. You may not assign These Terms without our consent, but
            we may assign them in connection with a merger, acquisition, or sale of
            assets. These Terms, together with our Privacy Policy, make up the{' '}
            <strong>entire agreement</strong> between you and Parceler regarding the
            Service.
          </p>

          <h2>Contact Us</h2>
          <p>
            Questions about These Terms are welcome. Reach our team through our{' '}
            <Link href="/contact">contact page</Link> and we will be glad to help.
          </p>
      </LegalShell>
    </>
  )
}
