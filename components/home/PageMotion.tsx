'use client'
import { useCallback, useRef } from 'react'
import { useGSAP } from '@/hooks/useGSAP'
import { EASE, SplitText } from '@/lib/gsap'
import s from './PageMotion.module.css'
// Elements with their own choreography (hero, catalog rail, product dialog).
const OWN = '#inicio, dialog, [data-rail]'
/**
 * Scroll choreography for every section below the hero. Markup opts in with
 * data attributes: [data-reveal] / [data-reveal-item], [data-count],
 * [data-scrub-words], [data-hover]; h2s, paragraphs, buttons and photos are
 * picked up automatically.
 */
export function PageMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    useCallback(({ gsap, ScrollTrigger }) => {
      const root = ref.current
      if (!root) return
      const free = (el: Element) => !el.closest(OWN)
      const all = (sel: string) =>
        [...root.querySelectorAll<HTMLElement>(sel)].filter(free)
      const once = (trigger: Element, start = 'top 88%') => ({
        trigger,
        start,
        once: true,
      })

      // Headings rise line by line out of a mask.
      all('section h2:not([data-scrub-words])').forEach((h) =>
        SplitText.create(h, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.2,
              stagger: 0.1,
              ease: EASE.expo,
              scrollTrigger: once(h),
            }),
        }),
      )
      // The statement lights up word by word as it crosses the screen.
      all('[data-scrub-words]').forEach((h) => {
        const { words } = SplitText.create(h, { type: 'words' })
        gsap.fromTo(
          words,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: h,
              start: 'top 85%',
              end: 'bottom 45%',
              scrub: true,
            },
          },
        )
      })
      // Loose copy and buttons fade up in small batches as they arrive.
      const loose = all('section p, section [data-btn]').filter(
        (el) => !el.closest('[data-reveal], h1, h2, h3, button, a'),
      )
      gsap.set(loose, { y: 26, autoAlpha: 0 })
      ScrollTrigger.batch(loose, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.08,
            ease: EASE.out,
          }),
      })
      // Grouped blocks: children stagger in, a touch of scale for depth.
      all('[data-reveal]').forEach((block) => {
        const items = block.querySelectorAll('[data-reveal-item]')
        gsap.from(items.length ? items : block, {
          y: 50,
          scale: 0.97,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: EASE.expo,
          scrollTrigger: once(block, 'top 85%'),
        })
      })
      // Photos: curtain reveal, settle from a zoom, then a slow parallax.
      all('section img').forEach((img) => {
        const wrap = img.parentElement as HTMLElement
        const round = getComputedStyle(wrap).borderRadius || '0px'
        if (!(img as HTMLImageElement).complete) {
          gsap.set(img, { autoAlpha: 0 })
          img.addEventListener(
            'load',
            () => gsap.to(img, { autoAlpha: 1, duration: 0.9, ease: EASE.out }),
            { once: true },
          )
        }
        gsap
          .timeline({ scrollTrigger: once(wrap, 'top 85%') })
          .fromTo(
            wrap,
            { clipPath: `inset(16% 6% 16% 6% round ${round})` },
            {
              clipPath: `inset(0% 0% 0% 0% round ${round})`,
              duration: 1.5,
              ease: EASE.expo,
              clearProps: 'clipPath',
            },
          )
          .fromTo(
            img,
            { scale: 1.4 },
            { scale: 1.12, duration: 2, ease: EASE.expo },
            0,
          )
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
      // Numbers count up the first time they are seen.
      all('[data-count]').forEach((el) => {
        const text = el.textContent ?? ''
        const match = text.match(/\d+/)
        if (!match) return
        const n = { v: 0 }
        gsap.to(n, {
          v: Number(match[0]),
          duration: 1.8,
          ease: 'power2.out',
          snap: { v: 1 },
          scrollTrigger: once(el),
          onUpdate: () =>
            (el.textContent = text.replace(match[0], String(n.v))),
        })
      })
      // Hover lift on cards and tiles.
      const lifts = all('[data-hover]').map((el) => {
        const enter = () =>
          gsap.to(el, { y: -6, duration: 0.45, ease: EASE.out })
        const leave = () => gsap.to(el, { y: 0, duration: 0.6, ease: EASE.out })
        el.addEventListener('pointerenter', enter)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointerenter', enter)
          el.removeEventListener('pointerleave', leave)
        }
      })
      // FAQ: animated accordion. JS takes over the one-open-at-a-time rule
      // (the native `name` would close siblings instantly, without motion).
      const details = all('details[name]') as HTMLDetailsElement[]
      const groups = new Map(details.map((d) => [d, d.name]))
      details.forEach((d) => d.removeAttribute('name'))
      const bodyOf = (d: HTMLDetailsElement) =>
        d.querySelector<HTMLElement>(':scope > :not(summary)')
      const close = (d: HTMLDetailsElement) => {
        gsap.fromTo(
          d.querySelector('summary svg'),
          { rotate: 45 },
          { rotate: 0, duration: 0.4, ease: EASE.out },
        )
        gsap.to(bodyOf(d), {
          height: 0,
          paddingTop: 0,
          autoAlpha: 0,
          overflow: 'hidden',
          duration: 0.45,
          ease: EASE.inOut,
          onComplete: () => {
            d.open = false
            gsap.set(bodyOf(d), {
              clearProps: 'height,paddingTop,opacity,visibility,overflow',
            })
          },
        })
      }
      const toggle = (e: MouseEvent) => {
        const summary = (e.target as Element).closest('summary')
        const d = summary?.parentElement as HTMLDetailsElement | undefined
        if (!d || !groups.has(d)) return
        e.preventDefault()
        if (d.open) return close(d)
        details
          .filter((o) => o !== d && o.open && groups.get(o) === groups.get(d))
          .forEach(close)
        d.open = true
        // fromTo: the [open] CSS already rotates the icon, so give GSAP the start.
        gsap.fromTo(
          summary!.querySelector('svg'),
          { rotate: 0 },
          { rotate: 45, duration: 0.4, ease: EASE.out },
        )
        gsap.from(bodyOf(d), {
          height: 0,
          paddingTop: 0,
          autoAlpha: 0,
          overflow: 'hidden',
          duration: 0.6,
          ease: EASE.expo,
          clearProps: 'height,paddingTop,overflow',
        })
      }
      root.addEventListener('click', toggle)
      return () => {
        lifts.forEach((off) => off())
        root.removeEventListener('click', toggle)
        groups.forEach((name, d) => d.setAttribute('name', name))
      }
    }, []),
    ref,
  )
  return (
    <main ref={ref} id="conteudo" className={s.motion}>
      {children}
    </main>
  )
}
