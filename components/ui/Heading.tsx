import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import s from './Heading.module.css'
type Size = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export function Heading({
  as: Tag = 'h2',
  size = 'h2',
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & {
  as?: Exclude<Size, 'display'>
  size?: Size
}) {
  return <Tag className={cn(s[`heading--${size}`], className)} {...props} />
}
