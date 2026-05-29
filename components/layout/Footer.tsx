import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { ContactForm } from '@/components/contact/ContactForm'
import { footerColumns, footerBottom } from '@/shared/data/footer'

export const Footer = () => {
  return (
    <footer
      className="bg-navy px-6 pb-8 pt-16 text-[#94A3B8] max-[600px]:px-4"
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-12 grid grid-cols-[1.6fr_1fr_1fr_1fr_1.4fr] gap-10 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          <div>
            <Logo white />

            <p className="mt-3.5 max-w-[260px] text-sm leading-[1.7]">
              Track all your parcels from 3,200+ carriers in one clean, simple
              interface. Available on iOS.
            </p>
          </div>

          {footerColumns.map((column, index) => (
            <div key={index}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.8px] text-white">
                {column.title}
              </h4>

              <ul className="flex list-none flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] no-underline transition-colors duration-200 hover:text-orange"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.8px] text-white">
              Get in touch
            </h4>

            <p className="mb-5 max-w-[260px] text-sm leading-[1.7]">
              Questions, feedback, or a carrier we should add? We&apos;d love to
              hear from you.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white no-underline transition-opacity duration-200 hover:opacity-90"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] pt-6 text-xs max-[600px]:flex-col max-[600px]:items-start">
          <span>{footerBottom.copyright}</span>
          <span>{footerBottom.madeWith}</span>
        </div>
      </div>
    </footer>
  )
}