import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import s from './Text.module.css'
export function Text({
  as: Tag = 'p',
  size = 'md',
  className,
  ...props
}: HTMLAttributes<HTMLElement> & {
  as?: 'p' | 'span' | 'div'
  size?: 'sm' | 'md' | 'lg'
}) {
  return <Tag className={cn(s[`text--${size}`], className)} {...props} />
}
