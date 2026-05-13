'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { CheckCircleIcon } from '@/components/ui/Icons'
import { useComingSoonToast } from '@/components/ui/ComingSoonToast'

export const FeaturesCTA = () => {
  const { trigger: showComingSoon, ToastEl } = useComingSoonToast()

  return (
    <section
      className="bg-navy px-6 py-24 text-center text-white"
      aria-labelledby="fp-cta-title"
    >
      <div className="mx-auto max-w-[720px]" data-reveal="up">
        <h2
          id="fp-cta-title"
          className="mb-4 text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.15] tracking-[-1px] text-white text-balance"
        >
          Ready to Track{' '}
          <em className="not-italic text-orange">Smarter</em>?
        </h2>

        <p className="mb-8 text-base leading-relaxed text-[#94A3B8] text-pretty">
          Join 50,000+ users who never miss a delivery. Download the Parceler
          app and start tracking — completely free.
        </p>

        <div className="inline-flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={showComingSoon}>
            <CheckCircleIcon width={18} height={18} strokeWidth="2.5" aria-hidden="true" />
            Download for iOS
          </Button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-200 hover:border-orange hover:bg-transparent hover:text-orange"
          >
            Browse Carriers
          </Link>
        </div>
      </div>

      {ToastEl}
    </section>
  )
}
