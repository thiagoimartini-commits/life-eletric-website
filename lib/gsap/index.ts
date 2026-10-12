import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, ScrollSmoother, SplitText)
// One motion vocabulary for the whole site.
export const EASE = {
  out: 'power3.out',
  expo: 'expo.out',
  inOut: 'power3.inOut',
}
export const DUR = { fast: 0.35, base: 0.8, slow: 1.4 }
/** Scroll to an element or y, through ScrollSmoother when it is active. */
export function scrollToTarget(target: Element | number, offset = 0) {
  const smoother = ScrollSmoother.get()
  if (smoother && typeof target !== 'number')
    return smoother.scrollTo(target, true, `top ${offset}px`)
  gsap.to(window, {
    scrollTo: { y: target, offsetY: offset, autoKill: true },
    duration: 1.1,
    ease: EASE.inOut,
  })
}
export { gsap, ScrollTrigger, ScrollSmoother, SplitText }
