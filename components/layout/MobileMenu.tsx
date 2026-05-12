'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navigationLinks } from '@/shared/data/navigation'
import { Button } from '@/components/ui/Button'
import { cn } from '@/shared/utils/cn'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const isLinkActive = (href: string, pathname: string) => {
  if (href.startsWith('#')) return false
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const pathname = usePathname()

  return (
    <>
      {/* <div
        className={cn(
          'fixed inset-0 z-999 bg-black/40 transition-opacity duration-300 min-[1025px]:hidden',
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      /> */}

      <div
        className={cn(
          'fixed top-20 right-4 left-4 z-9999 flex origin-top flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5 transition-all duration-300 min-[1025px]:hidden',
          isOpen
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-95 opacity-0',
        )}
        role="menu"
        aria-hidden={!isOpen}
      >
        {navigationLinks.map((link, index) => {
          const active = isLinkActive(link.href, pathname)
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                'px-6 py-5 text-base font-semibold tracking-[0.15em] text-navy uppercase no-underline transition-colors hover:text-orange',
                index !== 0 && 'border-t border-border',
                active && 'text-orange',
              )}
              aria-current={active ? 'page' : undefined}
            >
              {link.label}
            </Link>
          )
        })}

        <div className="border-t border-border p-5">
          <Button fullWidth>Download iOS App</Button>
        </div>
      </div>
    </>
  )
}
