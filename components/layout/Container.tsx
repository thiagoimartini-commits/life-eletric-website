import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import s from './Container.module.css'
export function Container({
  size = 'main',
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { size?: 'sm' | 'main' | 'full' }) {
  return (
    <div
      className={cn(s.container, s[`container--${size}`], className)}
      {...props}
    />
  )
}
