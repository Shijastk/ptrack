import Image from 'next/image'

export const BRANDFETCH_CLIENT_ID = '1idq3OQonwwF2lavFOT'

export function brandLogoUrl(domain: string, size = 256): string {
  return `https://cdn.brandfetch.io/${domain}/w/${size}/h/${size}?c=${BRANDFETCH_CLIENT_ID}`
}

interface BrandLogoProps {
  domain: string
  name: string
  size?: number
  className?: string
}

export function BrandLogo({
  domain,
  name,
  size = 256,
  className = 'h-full w-full object-contain',
}: BrandLogoProps) {
  return (
    <Image
      src={brandLogoUrl(domain, size)}
      alt={`${name} logo`}
      width={size}
      height={size}
      className={className}
      unoptimized
    />
  )
}
