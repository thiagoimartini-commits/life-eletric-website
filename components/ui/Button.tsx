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
      const icon = el.querySelector('svg:last-child')
      const enter = () => {
        gsap.to(el, { y: -3, duration: 0.35, ease: 'power3.out' })
        if (icon) gsap.to(icon, { x: 4, duration: 0.35, ease: 'power3.out' })
      }
      const leave = () => {
        gsap.to(el, { y: 0, scale: 1, duration: 0.5, ease: 'power3.out' })
        if (icon) gsap.to(icon, { x: 0, duration: 0.5, ease: 'power3.out' })
      }
      // Press: sink a little, spring back on release.
      const down = () =>
        gsap.to(el, { scale: 0.96, duration: 0.15, ease: 'power2.out' })
      const up = () =>
        gsap.to(el, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      el.addEventListener('pointerdown', down)
      el.addEventListener('pointerup', up)
      return () => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('pointerup', up)
      }
    }, []),
    ref,
  )
  const classes = cn(s.btn, s[`btn--${variant}`], s[`btn--${size}`], className)
  return (
    <span ref={ref} className={s.btn__wrap} data-btn>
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
