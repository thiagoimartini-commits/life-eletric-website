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
import s from './HeroSection.module.css'
const news =
  'Parcele em até 24x · Entregas para todo o Brasil · 1 ano de garantia · Suporte que acompanha você · '
export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      gsap.from('[data-hero-reveal]', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
      })
      gsap.to('[data-hero-marquee]', {
        xPercent: -50,
        duration: 20,
        ease: 'none',
        repeat: -1,
      })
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
          <div className={s.hero_home_layout}>
            <Image
              src="/images/hero.jpg"
              alt="E-bike INOW estacionada no alto de uma duna, sob céu azul"
              fill
              priority
              sizes="100vw"
              className={s.hero_home_image}
            />
            <div className={s.hero_home_shade} />
            <div className={s.hero_home_content}>
              <a
                href="#modelos"
                className={s.hero_home_news}
                data-hero-reveal
              >
                <span className={s.hero_home_news_tag}>Destaque</span>
                <span className={s.hero_home_news_track}>
                  <span data-hero-marquee>
                    {news}
                    <span aria-hidden="true">{news}</span>
                  </span>
                </span>
                <Icon name="arrow" />
              </a>
              <Heading
                as="h1"
                size="h1"
                className={s.hero_home_heading}
                data-hero-reveal
              >
                A vida pede movimento.
              </Heading>
              <Text
                size="lg"
                className={s.hero_home_paragraph}
                data-hero-reveal
              >
                Troque a pressa pelo vento no rosto. Encontre a elétrica que
                combina com você.
              </Text>
              <div data-hero-reveal className={s.hero_home_btn_wrap}>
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
