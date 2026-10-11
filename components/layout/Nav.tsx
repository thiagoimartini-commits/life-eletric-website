'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Container } from './Container'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { whatsapp } from '@/lib/catalog'
import s from './Nav.module.css'
const links = [
  ['Modelos', '/#modelos'],
  ['Viva a Life', '/#universo'],
  ['Por que Life?', '/#diferenciais'],
  ['Dúvidas', '/#duvidas'],
]
export function Nav() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])
  return (
    <header className={s.nav_wrap} data-theme="dark">
      <Container>
        <div className={s.nav_layout}>
          <div className={s.nav_left}>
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
          <div className={s.nav_right}>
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
          <div className={s.nav_toggle}>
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
        {open && (
          <nav
            id="mobile-menu"
            className={s.nav_mobile}
            aria-label="Navegação móvel"
          >
            {[...links, ['Visite a loja', '/#visite']].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <Icon name="diagonal" />
              </a>
            ))}
            <Button href={whatsapp()} target="_blank" rel="noopener noreferrer">
              Fale com a Life <Icon name="chat" />
            </Button>
          </nav>
        )}
      </Container>
    </header>
  )
}
