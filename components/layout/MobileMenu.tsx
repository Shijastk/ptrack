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
      <div
        className={cn(
          'fixed inset-0 z-modal bg-black/40 transition-opacity duration-300 min-[1025px]:hidden',
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={cn(
          'fixed top-0 right-0 z-modal flex h-full w-72 max-w-[80vw] flex-col gap-2 bg-white p-6 shadow-lg transition-transform duration-300 min-[1025px]:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        role="menu"
        aria-hidden={!isOpen}
      >
        {navigationLinks.map((link) => {
          const active = isLinkActive(link.href, pathname)
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                'rounded-md px-3 py-2 text-base font-medium text-slate no-underline transition-colors hover:bg-orange-light hover:text-orange',
                active && 'text-orange',
              )}
              aria-current={active ? 'page' : undefined}
            >
              {link.label}
            </Link>
          )
        })}

        <div className="mt-4">
          <Button fullWidth>Download iOS App</Button>
        </div>
      </div>
    </>
  )
}
