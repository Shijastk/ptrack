'use client'

import { useState } from 'react'
import { faqItems } from '@/shared/data/faq'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { cn } from '@/shared/utils/cn'
import { HelpCircleIcon, PlusIcon } from '@/components/ui/Icons'

export const FAQ = () => {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  return (
    <section
      className="py-20 px-6"
      id="faq"
      aria-labelledby="faq-title"
      data-reveal="up"
    >
      <div className="max-w-[740px] mx-auto">

        <SectionHeader
          tag="FAQ"
          tagIcon={<HelpCircleIcon className="w-3.5 h-3.5" strokeWidth="2.5" />}
          title="Frequently Asked Questions"
        />

        {/* LIST */}
        <div className="mt-10 flex flex-col gap-3">
          {faqItems.map((item) => {
            const isOpen = openItems.includes(item.id)

            return (
              <div
                key={item.id}
                className={cn(
                  'overflow-hidden rounded-xl border border-border transition-colors',
                  isOpen ? 'bg-bg' : 'bg-white',
                )}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-navy transition hover:bg-bg active:bg-orange-light"
                >
                  <span>{item.question}</span>

                  <PlusIcon
                    className={cn(
                      'h-4 w-4 shrink-0 text-muted transition-transform duration-200',
                      isOpen && 'rotate-45 text-orange',
                    )}
                    strokeWidth="2.5"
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
                    <p className="px-6 pb-5 text-sm leading-7 text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}