'use client'
import { useCallback, useRef } from 'react'
import { useGSAP } from '@/hooks/useGSAP'
import s from './PageMotion.module.css'
export function PageMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      const sections = ref.current?.querySelectorAll('section:not(#inicio)')
      sections?.forEach((section) => {
        const heading = section.querySelector('h2')
        if (heading)
          gsap.from(heading, {
            y: 35,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: heading, start: 'top 90%', once: true },
          })
      })
      // any [data-reveal] block fades up; its [data-reveal-item] children stagger in
      ref.current?.querySelectorAll('[data-reveal]').forEach((block) => {
        const items = block.querySelectorAll('[data-reveal-item]')
        gsap.from(items.length ? items : block, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: block, start: 'top 85%', once: true },
        })
      })
    }, []),
    ref,
  )
  return (
    <main ref={ref} id="conteudo" className={s.motion}>
      {children}
    </main>
  )
}
