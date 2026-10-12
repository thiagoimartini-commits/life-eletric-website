'use client'
import { useCallback, useRef } from 'react'
import { useGSAP } from '@/hooks/useGSAP'
// Rendered by PageHeader, so it mounts with the page content (not with the
// loading skeleton) and staggers in every [data-reveal] card of that <main>.
// Reduced motion: useGSAP skips the tween and cards render in place.
export function Reveal() {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      const cards = ref.current
        ?.closest('main')
        ?.querySelectorAll('[data-reveal]')
      if (!cards?.length) return
      gsap.from(cards, {
        y: 12,
        autoAlpha: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: { each: 0.04, amount: 0.4 },
      })
    }, []),
    ref,
  )
  return <span ref={ref} hidden />
}
