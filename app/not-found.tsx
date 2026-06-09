import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { HERO_H1_CLASS } from '@/lib/ui/headings'
import { cn } from '@/lib/utils/cn'

// Root not-found UI. Rendered inside the root layout (Navbar + Footer) and
// returned for any unmatched URL as well as explicit notFound() calls. Next
// serves it with a 404 status and auto-injects <meta name="robots" content="noindex">.

const helpfulLinks = [
  { href: '/tools', label: 'Tools' },
  { href: '/carriers', label: 'Carriers' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/blogs', label: 'Blog' },
]

export default function NotFound() {
  return (
    <section className="bg-white px-6 pb-24 pt-24 text-center">
      <Container size="sm">
        <p className="bg-gradient-to-b from-navy/15 to-navy/5 bg-clip-text text-[120px] font-extrabold leading-none tracking-[-4px] text-transparent sm:text-[160px]">
          404
        </p>

        <h1 className={cn('mx-auto mt-2 max-w-[480px]', HERO_H1_CLASS)}>
          This page took a wrong turn
        </h1>

        <p className="mx-auto mt-5 max-w-[440px] text-[15px] leading-relaxed text-muted text-balance">
          The page you&rsquo;re looking for has moved or never existed. Let&rsquo;s
          get you back on track.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/">
            <Button size="lg">Back to home</Button>
          </Link>
          <Link href="/tools">
            <Button
              variant="ghost"
              size="lg"
            >
              Browse tools
            </Button>
          </Link>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Popular pages
          </p>
          <nav className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {helpfulLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate transition-colors hover:text-orange"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  )
}
