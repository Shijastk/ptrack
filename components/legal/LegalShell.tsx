import { HERO_H1_CLASS } from '@/lib/ui/headings'

interface LegalShellProps {
  title: string
  lastUpdated: string
  children: React.ReactNode
}

/**
 * 17TRACK-style legal layout: a tinted header band with a centered title and
 * "Last Updated" line, followed by a white content card that holds the prose.
 */
export const LegalShell = ({
  title,
  lastUpdated,
  children,
}: LegalShellProps) => {
  return (
    <main className="bg-[linear-gradient(180deg,#EEF1FB_0%,#F4F6FB_220px,#F4F6FB_100%)]">
      <header className="px-6 pt-20 pb-10 text-center">
        <h1 className={HERO_H1_CLASS}>
          {title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          Last Updated:{' '}
          <span className="font-medium text-navy">{lastUpdated}</span>
        </p>
      </header>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-[1280px] rounded-2xl border border-border bg-white px-6 py-10 shadow-sm sm:px-12 sm:py-14">
          <article className="legal-prose">{children}</article>
        </div>
      </section>
    </main>
  )
}
