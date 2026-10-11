'use client'
import {
  useCallback,
  useRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
} from 'react'
import { cn } from '@/lib/utils'
import { useGSAP } from '@/hooks/useGSAP'
import s from './Button.module.css'
type Shared = {
  variant?: 'primary' | 'secondary' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}
type Props = Shared &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  )
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading,
  className,
  children,
  ...props
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      const el = ref.current?.firstElementChild
      if (!el) return
      const enter = () => gsap.to(el, { y: -2, duration: 0.2 })
      const leave = () => gsap.to(el, { y: 0, duration: 0.2 })
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
      return () => {
        el.removeEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave)
      }
    }, []),
    ref,
  )
  const classes = cn(s.btn, s[`btn--${variant}`], s[`btn--${size}`], className)
  return (
    <span ref={ref} className={s.btn__wrap}>
      {'href' in props && props.href ? (
        <a
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
          className={classes}
        >
          {children}
        </a>
      ) : (
        <button
          {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
          disabled={
            isLoading ||
            (props as ButtonHTMLAttributes<HTMLButtonElement>).disabled
          }
          className={classes}
        >
          {isLoading ? 'Enviando…' : children}
        </button>
      )}
    </span>
  )
}
