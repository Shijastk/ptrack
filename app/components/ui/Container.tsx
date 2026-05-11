// components/ui/Container.tsx
import { cn } from '@/lib/utils'
import { ElementType, HTMLAttributes, ReactNode } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  size?: 'sm' | 'md' | 'lg' | 'xl'
  children: ReactNode
}

export const Container = ({
  as: Tag = 'div',
  size = 'lg',
  className,
  children,
  ...props
}: ContainerProps) => {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-6',
        size === 'sm' && 'max-w-[640px]',
        size === 'md' && 'max-w-[740px]',
        size === 'lg' && 'max-w-[1100px]',
        size === 'xl' && 'max-w-[1280px]',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
