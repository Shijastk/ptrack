'use client'

import { useState } from 'react'
import { faqItems } from '@/data/faq'
import { cn } from '@/lib/utils/cn'
import { Plus } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqPageLd } from '@/lib/seo/jsonLd'

export const FAQ = () => {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <section
      className="bg-white px-6 py-24"
      id="faq"
      aria-labelledby="faq-title"
    >
      <JsonLd
        data={faqPageLd(
          faqItems.map((item) => ({
            question: item.question,
            answer: item.answer,
          })),
        )}
      />
      <div className="mx-auto max-w-[820px]">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
            FAQ
          </div>
          <h2
            id="faq-title"
            className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-navy md:text-[44px]"
          >
            Common questions,
            <br />
            <span className="text-muted">plain answers.</span>
          </h2>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {faqItems.map((item) => {
            const isOpen = openItems.includes(item.id)
            return (
              <div key={item.id}>
                <button
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-[15.5px] font-semibold text-navy transition-colors hover:bg-bg"
                >
                  <span>{item.question}</span>
                  <Plus
                    size={16}
                    strokeWidth={2}
                    className={cn(
                      'shrink-0 text-muted transition-transform duration-200',
                      isOpen && 'rotate-45 text-orange',
                    )}
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 text-[14px] leading-7 text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 text-center text-[14px] text-muted">
          Still stuck?{' '}
          <a
            href="mailto:support@parcelerapp.com"
            className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange"
          >
            Email support
          </a>
          .
        </div>
      </div>
    </section>
  )
}
