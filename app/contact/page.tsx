import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { ContactForm } from '@/components/contact/ContactForm'
import { MessageCircleIcon, CheckIcon } from '@/components/ui/Icons'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { breadcrumbLd, faqPageLd, webPageLd } from '@/lib/seo/jsonLd'

const DESCRIPTION =
  'Get in touch with the Parceler team. Send us a message, report an issue, or ask a question about tracking your parcels across 3,200+ carriers.'

export const metadata = buildPageMetadata({
  title: 'Contact',
  description: DESCRIPTION,
  path: '/contact',
})

const helpTopics = [
  'A carrier or tracking format we don’t support yet',
  'Something looks wrong with a tracking result',
  'Feedback or an idea for the app',
  'API access or business use',
]

const faqs = [
  {
    q: 'Can you give me an update on my specific parcel?',
    a: 'Parceler aggregates tracking data but doesn’t operate the carrier networks. For the status of a shipment, track it on our home page or reach the carrier directly — though we’re glad to help if something looks off.',
  },
  {
    q: 'I found a bug or a carrier that isn’t supported.',
    a: 'Tell us using the form. Include the carrier name or a sample tracking-number format and we’ll look into adding or fixing it.',
  },
  {
    q: 'Do you offer an API or business plans?',
    a: 'Send a short note about your use case and expected volume, and we’ll point you in the right direction.',
  },
]

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          name: 'Contact Parceler',
          description: DESCRIPTION,
          path: '/contact',
          type: 'ContactPage',
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <JsonLd
        data={faqPageLd(faqs.map((item) => ({ question: item.q, answer: item.a })))}
      />
      <PageHero
        ariaLabel="Contact Parceler"
        tag="We’d love to hear from you"
        tagIcon={<MessageCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Get in"
        titleAccent="touch"
        description="Questions, feedback, or a carrier we should add? Send us a message and the Parceler team will get back to you."
      />

      <section className="relative overflow-hidden px-6 pb-28">
        {/* warm glow, echoing the home hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(249,115,22,0.10) 0%, rgba(249,115,22,0.03) 45%, rgba(255,255,255,0) 80%)',
          }}
        />

        <div className="relative mx-auto grid max-w-[1080px] items-start gap-x-20 gap-y-16 lg:grid-cols-[1fr_minmax(0,460px)]">
          {/* Left — intro + facts + FAQ */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Message us
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-navy md:text-[40px]">
              Tell us what’s
              <br />
              on your mind
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-muted">
              Drop your question, feedback, or a carrier we should add in the
              form — it goes straight to the Parceler team. A real person reads
              every message and replies to the email you provide.
            </p>

            <div className="mt-9 border-t border-border pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                What we can help with
              </p>
              <ul className="mt-4 space-y-3">
                {helpTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-light text-orange">
                      <CheckIcon width={11} height={11} strokeWidth="3" />
                    </span>
                    <span className="text-[15px] leading-[1.5] text-navy">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="mt-12 text-[22px] font-bold tracking-[-0.02em] text-navy">
              Before you write
            </h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[15px] font-semibold text-navy transition-colors hover:text-orange [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="relative h-4 w-4 shrink-0 text-muted transition-colors group-open:text-orange"
                    >
                      <span className="absolute left-1/2 top-1/2 h-[2px] w-3.5 -translate-x-1/2 -translate-y-1/2 rounded bg-current" />
                      <span className="absolute left-1/2 top-1/2 h-3.5 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-[14px] leading-7 text-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-8 text-[14px] text-muted">
              New here?{' '}
              <Link
                href="/how-it-works"
                className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange"
              >
                See how Parceler works
              </Link>
              .
            </p>
          </div>

          {/* Right — message form, styled like the home search card */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-[20px] border border-border bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.06)] sm:p-8">
              <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-navy">
                Send us a message
              </h2>
              <p className="mt-1.5 text-[14px] text-muted">
                We’ll reply to the email you provide.
              </p>
              <div className="mt-6">
                <ContactForm variant="light" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
