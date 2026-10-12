'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Container } from './Container'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { whatsapp } from '@/lib/catalog'
import { useGSAP } from '@/hooks/useGSAP'
import { gsap, EASE } from '@/lib/gsap'
import s from './Nav.module.css'
const links = [
  ['Modelos', '/#modelos'],
  ['Viva a Life', '/#universo'],
  ['Por que Life?', '/#diferenciais'],
  ['Dúvidas', '/#duvidas'],
]
export function Nav() {
  const [open, setOpen] = useState(false)
  // `shown` keeps the mobile menu mounted while its closing tween plays.
  const [shown, setShown] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  useGSAP(
    useCallback(({ gsap }) => {
      gsap.fromTo(
        '[data-nav-item]',
        { y: -28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: EASE.expo,
          delay: 0.25,
        },
      )
    }, []),
    header,
  )
  useEffect(() => {
    if (open) setShown(true)
  }, [open])
  useEffect(() => {
    const el = menu.current
    if (!shown || !el) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open) {
      if (still) return
      gsap
        .timeline()
        .fromTo(
          el,
          { height: 0, autoAlpha: 0 },
          { height: 'auto', autoAlpha: 1, duration: 0.6, ease: EASE.expo },
        )
        .fromTo(
          el.querySelectorAll('a, button'),
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: EASE.out },
          0.1,
        )
    } else if (still) setShown(false)
    else
      gsap.to(el, {
        height: 0,
        autoAlpha: 0,
        duration: 0.45,
        ease: EASE.inOut,
        onComplete: () => setShown(false),
      })
  }, [open, shown])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])
  return (
    <header ref={header} className={s.nav_wrap} data-theme="dark">
      <Container>
        <div className={s.nav_layout}>
          <div className={s.nav_left} data-nav-item>
            <a
              href="/#inicio"
              aria-label="Life Eletric — início"
              className={s.nav_logo}
            >
              <Image
                src="/images/logo-dark.webp"
                alt="Life Eletric"
                width={1028}
                height={266}
                priority
              />
            </a>
            <nav className={s.nav_links} aria-label="Navegação principal">
              {links.map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className={s.nav_right} data-nav-item>
            <a href="/#visite" className={s.nav_link_secondary}>
              Visite a loja
            </a>
            <Button
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              Encontre sua Life
            </Button>
          </div>
          <div className={s.nav_toggle} data-nav-item>
            <Button
              variant="tertiary"
              size="sm"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'close' : 'menu'} />
            </Button>
          </div>
        </div>
        {shown && (
          <div ref={menu} className={s.nav_mobile_wrap}>
            <nav
              id="mobile-menu"
              className={s.nav_mobile}
              aria-label="Navegação móvel"
            >
              {[...links, ['Visite a loja', '/#visite']].map(
                ([label, href]) => (
                  <a key={href} href={href} onClick={() => setOpen(false)}>
                    {label}
                    <Icon name="diagonal" />
                  </a>
                ),
              )}
              <Button
                href={whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale com a Life <Icon name="chat" />
              </Button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  )
}
