import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/shared/utils/cn'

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
      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px]">
        <Image
          src="/logo.png"
          alt="Parceler logo"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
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