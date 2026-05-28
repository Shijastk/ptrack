'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { navigationLinks } from '@/shared/data/navigation'
import { MobileMenu } from './MobileMenu'
import { cn } from '@/shared/utils/cn'
import { Download } from 'lucide-react'
import { useComingSoonToast } from '@/components/ui/ComingSoonToast'

const isLinkActive = (href: string, pathname: string) => {
  if (href.startsWith('#')) return false
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { trigger: showComingSoon, ToastEl } = useComingSoonToast()
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (menuRef.current?.contains(target)) return
      if (toggleRef.current?.contains(target)) return
      setIsMobileMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isMobileMenuOpen])

  if (pathname === '/tracking' || pathname.startsWith('/tracking/')) return null

  return (
    <>
      <nav
        className={cn(
          'sticky top-0 z-1000 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          isScrolled
            ? 'px-4 pt-3 max-[600px]:px-2.5 max-[600px]:pt-2'
            : 'bg-white/92 backdrop-blur-[12px]',
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className={cn(
            'mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-6 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] max-[600px]:px-4',
            isScrolled &&
              'rounded-[8px] bg-white/92 px-4 shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur-[12px] max-[600px]:px-3',
          )}
        >
          <Logo />

          <ul
            className="flex list-none items-center gap-8 max-[1024px]:hidden"
            role="list"
          >
            {navigationLinks.map((link) => {
              const active = isLinkActive(link.href, pathname)

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'text-sm font-medium text-slate no-underline transition-colors duration-200 hover:text-orange',
                      active && 'text-orange'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3 max-[600px]:gap-2.5">
            {/* <Button
              variant="ghost"
              className="max-[600px]:px-3.5 max-[600px]:py-[9px] max-[380px]:px-3 max-[380px]:py-2"
            >
              Sign in
            </Button> */}

            <Button
              onClick={showComingSoon}
              className="max-[1024px]:gap-1.5 max-[1024px]:rounded-[6px] max-[1024px]:px-3 max-[1024px]:py-1.5 max-[1024px]:text-xs"
            >
              <Download
                size={16}
                strokeWidth={2.5}
                className="max-[1024px]:h-3.5 max-[1024px]:w-3.5"
              />
              Download App
            </Button>

            <button
              ref={toggleRef}
              className="relative hidden h-6 w-6 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-1 transition-transform duration-150 outline-none [-webkit-tap-highlight-color:transparent] focus:outline-none active:scale-90 max-[1024px]:flex"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={cn(
                  'absolute block h-0.5 w-[22px] rounded-sm bg-navy transition-all duration-200 ease-in-out',
                  isMobileMenuOpen ? 'rotate-45' : '-translate-y-[7px]',
                )}
              />
              <span
                className={cn(
                  'absolute block h-0.5 w-[22px] rounded-sm bg-navy transition-opacity duration-200 ease-in-out',
                  isMobileMenuOpen ? 'opacity-0' : 'opacity-100',
                )}
              />
              <span
                className={cn(
                  'absolute block h-0.5 w-[22px] rounded-sm bg-navy transition-all duration-200 ease-in-out',
                  isMobileMenuOpen ? '-rotate-45' : 'translate-y-[7px]',
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        ref={menuRef}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {ToastEl}
    </>
  )
}