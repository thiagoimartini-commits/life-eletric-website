'use client'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import {
  gsap,
  EASE,
  ScrollSmoother,
  ScrollTrigger,
  scrollToTarget,
} from '@/lib/gsap'
import s from './Motion.module.css'
const NAV_OFFSET = 16
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/**
 * Site-wide motion shell: smooth wheel scrolling (desktop), smooth in-page
 * anchor scrolling, a curtain between pages and a press pulse on outbound
 * links. Everything is skipped under prefers-reduced-motion.
 */
export function Motion({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const curtain = useRef<HTMLDivElement>(null)
  const leaving = useRef(false)
  useLayoutEffect(() => {
    if (reduced()) return
    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.1,
      smoothTouch: false,
      normalizeScroll: false,
    })
    // Triggers created by pages before the smoother existed re-measure here.
    ScrollTrigger.refresh()
    return () => smoother.kill()
  }, [])
  // New page: jump to top (or the hash) under the curtain, then lift it.
  useEffect(() => {
    const smoother = ScrollSmoother.get()
    const target = location.hash && document.querySelector(location.hash)
    if (target) requestAnimationFrame(() => scrollToTarget(target, NAV_OFFSET))
    else smoother?.scrollTop(0)
    ScrollTrigger.refresh()
    if (!leaving.current) return
    leaving.current = false
    gsap.to(curtain.current, {
      yPercent: -100,
      duration: 0.9,
      ease: EASE.inOut,
      delay: 0.1,
      onComplete: () => gsap.set(curtain.current, { autoAlpha: 0 }),
    })
  }, [path])
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.(
        'a[href]',
      ) as HTMLAnchorElement | null
      if (!a || e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const url = new URL(a.href, location.href)
      // Outbound / new tab: let the browser go, just give the press a pulse.
      if (a.target === '_blank' || url.origin !== location.origin) {
        if (!reduced())
          gsap.fromTo(
            a,
            { scale: 0.94 },
            { scale: 1, duration: 0.5, ease: 'back.out(3)' },
          )
        return
      }
      if (reduced()) return
      // Same page anchor: glide there.
      if (url.pathname === location.pathname && url.hash) {
        const target = document.querySelector(url.hash)
        if (!target) return
        e.preventDefault()
        history.pushState(null, '', url.hash)
        scrollToTarget(target, NAV_OFFSET)
        return
      }
      if (url.pathname === location.pathname) return
      // Another page: curtain up, then client-side navigation.
      e.preventDefault()
      leaving.current = true
      gsap
        .timeline()
        .set(curtain.current, { autoAlpha: 1, yPercent: 100 })
        .to(curtain.current, { yPercent: 0, duration: 0.7, ease: EASE.inOut })
        .add(() => router.push(url.pathname + url.search + url.hash))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [router])
  return (
    <>
      <div ref={curtain} className={s.curtain} aria-hidden="true" />
      <div id="smooth-wrapper">
        <div id="smooth-content">{children}</div>
      </div>
    </>
  )
}
