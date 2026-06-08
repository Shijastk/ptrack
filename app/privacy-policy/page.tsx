import Link from 'next/link'
import { InfoIcon } from '@/components/ui/Icons'
import { LegalShell } from '@/components/legal/LegalShell'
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Privacy Policy',
          description: DESCRIPTION,
          path: '/privacy-policy',
        })}
      />
      <LegalShell title="Privacy Policy" lastUpdated={LAST_UPDATED}>
        <p>
            Parceler (hereinafter called &quot;Parceler&quot;, &quot;we&quot;,
            &quot;our&quot;, or &quot;us&quot;) provides a parcel tracking service
            that lets you monitor shipments from more than{' '}
            <strong>3,200 carriers</strong> worldwide. We built Parceler on the
            belief that keeping track of a package should be simple, and that your
            privacy should never be the price of that simplicity. This Privacy
            Policy explains, in plain language, what information we collect when
            you use our website and iOS application, why we collect it, who we
            share it with, and the choices you have along the way. By using the
            Licensed Software, you agree to the collection and use of information
            in accordance with this policy.
          </p>

          <h2>Information We Collect</h2>
          <p>
            We try to collect as little as possible, and only what we genuinely
            need to return a tracking result and keep the service running well.
            The categories of information we collect are:
          </p>
          <ul>
            <li>
              <strong>Tracking data</strong> &mdash; the tracking numbers and
              carrier names you enter to look up shipments, along with the status
              history returned by carriers.
            </li>
            <li>
              <strong>Device information</strong> &mdash; anonymous identifiers,
              app version, device model, operating system, and crash reports used
              to keep the app stable across the many phones and browsers our users
              rely on.
            </li>
            <li>
              <strong>Usage analytics</strong> &mdash; aggregated information
              about which features are used most often, with no personal
              identifiers attached.
            </li>
            <li>
              <strong>Optional account details</strong> &mdash; if you choose to
              save shipments to an account, the email address you provide and the
              shipments you save.
            </li>
          </ul>

          <h2>How We Collect Information</h2>
          <p>Information reaches us in three ways:</p>
          <ul>
            <li>
              <strong>Directly from you</strong> &mdash; when you type a tracking
              number, create an account, or send us a message through our contact
              form.
            </li>
            <li>
              <strong>Automatically</strong> &mdash; through cookies, software
              development kits, and similar technologies that record how the
              website and app are being used.
            </li>
            <li>
              <strong>From third parties</strong> &mdash; specifically the
              carriers and logistics partners that send shipment status back to us
              in response to the tracking numbers you ask about.
            </li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>The data we collect goes toward a short list of purposes:</p>
          <ul>
            <li>Fetch live status updates from carrier networks.</li>
            <li>Send you the delivery notifications you have opted in to.</li>
            <li>Diagnose problems and improve the reliability of the app.</li>
            <li>
              Communicate important service updates such as outages or changes to
              this policy.
            </li>
          </ul>
          <div className="legal-callout">
            <InfoIcon className="h-5 w-5" aria-hidden="true" />
            <p>
              <strong>We do not sell</strong> your personal information to third
              parties, and we never use your tracking history for advertising.
              Your packages are your business, not a product we trade.
            </p>
          </div>

          <h2>Legal Bases for Processing</h2>
          <p>
            If you are in a region that requires us to name a legal basis for
            handling your information &mdash; such as the European Economic Area
            or the United Kingdom &mdash; we rely on one or more of the following,
            depending on the situation:
          </p>
          <ul>
            <li>
              <strong>Performance of a contract</strong> &mdash; to return the
              tracking results you ask for and to provide the account features you
              sign up for.
            </li>
            <li>
              <strong>Legitimate interests</strong> &mdash; to keep the Service
              secure, diagnose problems, and understand in aggregate how Parceler
              is used, where those interests are not overridden by your rights.
            </li>
            <li>
              <strong>Consent</strong> &mdash; for optional things like delivery
              notifications and certain cookies, which you are free to withdraw at
              any time.
            </li>
            <li>
              <strong>Legal obligation</strong> &mdash; where the law requires us
              to retain or disclose certain information.
            </li>
          </ul>

          <h2>Cookies and Tracking Technologies</h2>
          <p>
            Like most websites and apps, we use cookies and similar technologies
            to keep you signed in, remember your preferences, measure performance,
            and understand how the service is used. You can control or disable
            cookies through your browser settings, though you may find that some
            features no longer behave as intended without them. What we do{' '}
            <mark>not</mark> do is use your tracking history to build advertising
            profiles, and we do not allow third-party ad networks to follow you
            across other websites by way of our service.
          </p>

          <p>The cookies and similar technologies we use fall into a few groups:</p>
          <ul>
            <li>
              <strong>Strictly necessary</strong> &mdash; required for the site to
              function, such as remembering your session and keeping it secure.
              These cannot be switched off through our interface.
            </li>
            <li>
              <strong>Preference</strong> &mdash; remember choices you make, like
              your language or the carriers you look up most often.
            </li>
            <li>
              <strong>Analytics</strong> &mdash; help us count visits and see which
              features are used, always in aggregate, so we can improve the
              Service.
            </li>
          </ul>

          <h2>Analytics and Service Providers</h2>
          <p>
            We rely on a small number of trusted providers to host our
            infrastructure, deliver notifications, and measure performance. These
            partners process information <strong>only on our behalf</strong>, under
            contracts that limit what they may do with it, and they are not
            permitted to use your data for their own purposes. We do not run
            third-party advertising networks on Parceler, and we do not let
            advertisers track you across other sites through our service.
          </p>

          <h2>Push Notifications and Communications</h2>
          <p>
            If you opt in, we send push notifications and emails about the
            shipments you are tracking &mdash; delivery updates, exceptions, and
            the occasional important notice about the Service. You can turn these
            off at any time from your device settings or by using the unsubscribe
            link in any email. We will still send the rare message we are legally
            required to send, such as a material change to this policy.
          </p>

          <h2>Sharing and Disclosure</h2>
          <p>
            We share information only in a few limited situations, and never for
            money:
          </p>
          <ul>
            <li>
              <strong>Carriers</strong> &mdash; when you request tracking updates,
              we pass the tracking number you entered to the relevant carrier so
              it can return the latest status. From that point the carrier handles
              the information under its own privacy practices.
            </li>
            <li>
              <strong>Service providers</strong> &mdash; the vendors that host our
              infrastructure, deliver notifications, or help us analyze usage, each
              bound by confidentiality obligations.
            </li>
            <li>
              <strong>Legal reasons</strong> &mdash; when required by law,
              regulation, or legal process, or where doing so is necessary to
              protect the rights, safety, and property of our users or of Parceler.
            </li>
            <li>
              <strong>Business transfers</strong> &mdash; in connection with a
              merger, acquisition, or sale of assets, with notice to you as
              required by law.
            </li>
          </ul>

          <h2>Third-Party Services and Links</h2>
          <p>
            Parceler depends on third-party carriers, and our pages may link out
            to external websites or services that we do not control. This Privacy
            Policy does not extend to those third parties, so we encourage you to
            read the privacy practices of any carrier or website you interact with
            through Parceler.
          </p>

          <h2>International Data Transfers</h2>
          <p>
            We operate globally, which means the information we collect may be
            processed and stored in countries other than your own, where the rules
            around data protection can differ from those at home. Wherever your
            data happens to be processed, we apply appropriate safeguards designed
            to protect it consistently with this policy and with applicable law.
          </p>

          <h2>Data Retention</h2>
          <p>
            Quick lookups are kept only for as long as it takes to return a
            result. Tracking numbers you save to an account stay available until
            you remove them or delete the account itself. Anonymous analytics may
            live on a while longer in aggregate form so we can study trends over
            time, but we <strong>delete or anonymize</strong> personal information
            once it is no longer needed for the purposes described here.
          </p>

          <h2>Security</h2>
          <p>
            We protect your data with industry-standard encryption both in transit
            and at rest, we follow the principle of least privilege so that
            internal access is limited to those who need it, and we review our
            security practices on a regular basis. No system is ever perfectly
            secure, and we will not pretend otherwise, but we work continuously to
            keep the gap between &quot;very secure&quot; and &quot;perfect&quot; as
            small as we can.
          </p>

          <h2>Your Rights and Choices</h2>
          <p>
            Depending on where you live, you may have the right to access,
            correct, export, restrict, or delete the personal information we hold
            about you, and to object to certain kinds of processing. Where we rely
            on your consent to use your data, you are free to withdraw it at any
            time. You can exercise any of these rights by getting in touch with us;
            we will respond within the timeframe the law requires, and we will
            never treat you differently for having asked.
          </p>

          <h2>Your Rights in the European Economic Area and the UK</h2>
          <p>
            If you are located in the EEA, the UK, or another region with similar
            laws, you have the right to access the personal data we hold about you,
            to have it corrected or erased, to restrict or object to how we process
            it, and to receive a copy in a portable format. Where we process your
            data on the basis of consent, you may withdraw that consent at any
            time. You also have the right to lodge a complaint with your local data
            protection authority, though we hope you will give us the chance to put
            things right first.
          </p>

          <h2>Your Rights in California</h2>
          <p>
            If you are a California resident, the CCPA and CPRA give you the right
            to know what personal information we collect and how we use it, to
            request access to or deletion of that information, and to correct
            inaccuracies. You also have the right not to be discriminated against
            for exercising these rights. Because we{' '}
            <strong>do not sell or share</strong> personal information as those
            terms are defined under California law, there is no &quot;Do Not
            Sell&quot; action for you to take &mdash; but you are welcome to contact
            us with any request all the same.
          </p>

          <h2>Do Not Track</h2>
          <p>
            Some browsers offer a &quot;Do Not Track&quot; signal. Because there is
            still no agreed industry standard for how to interpret it, Parceler
            does not currently respond to these signals differently. We do, however,
            limit tracking to what the service genuinely needs, regardless of the
            signal your browser sends.
          </p>

          <h2>Children&rsquo;s Privacy</h2>
          <p>
            Parceler is not directed to children under 13, and we do not knowingly
            collect information from them. If you believe a child has provided us
            with personal information, please contact us and we will delete it
            promptly.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may revise this Privacy Policy from time to time as our service
            evolves. When we make material changes we will update the &quot;Last
            updated&quot; date at the top and, where it is appropriate, let you
            know in the app or by email. Continuing to use Parceler after an update
            means you accept the revised policy.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about this policy or about the data we hold,
            reach our team through our{' '}
            <Link href="/contact">contact page</Link> and we will be glad to help.
            You can also read the{' '}
            <Link href="/terms-of-service">Terms of Service</Link> that govern your
            use of Parceler.
          </p>
      </LegalShell>
    </>
  )
}
