'use client'
import { useEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
export function useGSAP(
  callback: (api: {
    gsap: typeof gsap
    ScrollTrigger: typeof ScrollTrigger
  }) => void | (() => void),
  scope: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(
        () => callback({ gsap, ScrollTrigger }),
        scope,
      )
      return () => context.revert()
    })
    return () => media.revert()
  }, [callback, scope])
}
