'use client'
import { useRef, useCallback } from 'react'
import Image from 'next/image'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useGSAP } from '@/hooks/useGSAP'
import { EASE, SplitText } from '@/lib/gsap'
import s from './HeroSection.module.css'
const news =
  'Parcele em até 48x · Entregas para todo o Brasil · 1 ano de garantia · Suporte que acompanha você · '
export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      const q = gsap.utils.selector(ref)
      const [layout] = q('[data-hero-layout]') as HTMLElement[]
      const [media] = q('[data-hero-media]')
      const [img] = q('[data-hero-media] img')
      const [heading] = q('h1')
      const words = SplitText.create(heading, {
        type: 'words',
        mask: 'words',
      }).words
      // Opening: the frame opens like a curtain, the photo settles, then copy.
      gsap
        .timeline({ defaults: { ease: EASE.expo } })
        .set(layout, { autoAlpha: 1 })
        .fromTo(
          layout,
          { clipPath: 'inset(10% 8% 10% 8% round 2rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1rem)',
            duration: 1.6,
            clearProps: 'clipPath',
          },
          0,
        )
        .fromTo(media, { scale: 1.3 }, { scale: 1, duration: 2.4 }, 0)
        .fromTo(
          q('[data-hero-shade]'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.4 },
          0.3,
        )
        .fromTo(
          q('[data-hero-news]'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1 },
          0.5,
        )
        .fromTo(
          words,
          { yPercent: 120 },
          { yPercent: 0, duration: 1.3, stagger: 0.09 },
          0.55,
        )
        .fromTo(
          q('[data-hero-text]'),
          { y: 28, autoAlpha: 0, filter: 'blur(10px)' },
          { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.2 },
          0.95,
        )
        .fromTo(
          q('[data-hero-btns] > *'),
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 },
          1.1,
        )
      gsap.to(q('[data-hero-marquee]'), {
        xPercent: -50,
        duration: 22,
        ease: 'none',
        repeat: -1,
      })
      // Leaving: the photo drifts slower than the page, the copy lifts away.
      const scroll = {
        trigger: layout,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
      gsap.to(media, { yPercent: 18, ease: 'none', scrollTrigger: scroll })
      // fromTo: the frame is still hidden here, so a plain `to` would read
      // autoAlpha 0 as the start value and keep the copy invisible.
      gsap.fromTo(
        q('[data-hero-content]'),
        { y: 0, autoAlpha: 1 },
        { y: -90, autoAlpha: 0.15, ease: 'none', scrollTrigger: scroll },
      )
      // Pointer: a gentle float of the photo (fine pointers only).
      if (!matchMedia('(pointer: fine)').matches) return
      gsap.set(img, { scale: 1.06 })
      const x = gsap.quickTo(img, 'x', { duration: 1.2, ease: EASE.out })
      const y = gsap.quickTo(img, 'y', { duration: 1.2, ease: EASE.out })
      const move = (e: PointerEvent) => {
        const r = layout.getBoundingClientRect()
        x(((e.clientX - r.left) / r.width - 0.5) * -24)
        y(((e.clientY - r.top) / r.height - 0.5) * -16)
      }
      layout.addEventListener('pointermove', move)
      return () => layout.removeEventListener('pointermove', move)
    }, []),
    ref,
  )
  return (
    <div ref={ref}>
      <Section
        id="inicio"
        theme="dark"
        spacing="xs"
        className={s.hero_home_wrap}
      >
        <Container size="full">
          <div className={s.hero_home_layout} data-hero-layout data-hero-reveal>
            <div className={s.hero_home_media} data-hero-media>
              <Image
                src="/images/hero.jpg"
                alt="E-bike INOW estacionada no alto de uma duna, sob céu azul"
                fill
                priority
                sizes="100vw"
                className={s.hero_home_image}
              />
            </div>
            <div className={s.hero_home_shade} data-hero-shade />
            <div className={s.hero_home_content} data-hero-content>
              <a href="#modelos" className={s.hero_home_news} data-hero-news>
                <span className={s.hero_home_news_tag}>Destaque</span>
                <span className={s.hero_home_news_track}>
                  <span data-hero-marquee>
                    {news}
                    <span aria-hidden="true">{news}</span>
                  </span>
                </span>
                <Icon name="arrow" />
              </a>
              <Heading as="h1" size="h1" className={s.hero_home_heading}>
                A vida pede movimento.
              </Heading>
              <Text size="lg" className={s.hero_home_paragraph} data-hero-text>
                Troque a pressa pelo vento no rosto. Encontre a elétrica que
                combina com você.
              </Text>
              <div className={s.hero_home_btn_wrap} data-hero-btns>
                <Button href="#modelos">Explore os modelos</Button>
                <Button
                  href="#universo"
                  variant="tertiary"
                  className={s.hero_home_btn_outline}
                >
                  Conheça a Life
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
