import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import s from './Card.module.css'
export function Card({
  hoverable,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { hoverable?: boolean }) {
  return (
    <div
      data-hoverable={hoverable}
      className={cn(s.card, className)}
      {...props}
    />
  )
}
