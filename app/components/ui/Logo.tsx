// components/ui/Logo.tsx
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { MapPinIcon } from '@/components/ui/Icons'

interface LogoProps {
  className?: string
  textClassName?: string
  white?: boolean
}

export const Logo = ({ className, textClassName, white }: LogoProps) => {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2.5 no-underline',
        className
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]">
        <MapPinIcon className="h-5 w-5" stroke="white" strokeWidth="2.5" />
      </div>

      <span
        className={cn(
          'text-xl font-extrabold tracking-[-0.5px] text-navy max-[380px]:text-lg',
          white && 'text-white',
          textClassName
        )}
      >
        Parcel<span className="text-orange">er</span>
      </span>
    </Link>
  )
}