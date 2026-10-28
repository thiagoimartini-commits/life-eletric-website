'use client'
import { useCallback, useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { products, whatsapp, type Product } from '@/lib/catalog'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useGSAP } from '@/hooks/useGSAP'
import { gsap, EASE } from '@/lib/gsap'
import s from './Catalog.module.css'
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export function Catalog() {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState<Product | null>(null)
  const [shot, setShot] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const count = () =>
    section.current?.querySelector<HTMLElement>('[data-total]') ?? null
  // Sold-out models go last (sort is stable, so catalog order holds otherwise).
  const matches = products
    .filter((p) => filter === 'Todos' || p.category === filter)
    .sort((a, b) => Number(b.available) - Number(a.available))
  // Cards: cascade in on first sight; after a filter change, slide in again
  // and count the total to its new value.
  useGSAP(
    useCallback(
      ({ gsap }) => {
        const cards = rail.current?.children
        if (!cards?.length) return
        // Photos fade in as they finish loading instead of popping.
        rail.current?.querySelectorAll('img').forEach((img) => {
          if (img.complete) return
          gsap.set(img, { autoAlpha: 0, scale: 1.08 })
          img.addEventListener(
            'load',
            () =>
              gsap.to(img, {
                autoAlpha: 1,
                scale: 1,
                duration: 1,
                ease: EASE.out,
              }),
            { once: true },
          )
        })
        const from = { x: 80, y: 30, autoAlpha: 0, rotate: 1.5 }
        const to = {
          x: 0,
          y: 0,
          autoAlpha: 1,
          rotate: 0,
          duration: 1.1,
          stagger: 0.09,
          ease: EASE.expo,
        }
        if (first.current) {
          first.current = false
          gsap.fromTo(cards, from, {
            ...to,
            scrollTrigger: {
              trigger: rail.current,
              start: 'top 85%',
              once: true,
            },
          })
          return
        }
        gsap.fromTo(cards, from, to)
        const total = count()
        const n = { v: Number(total?.dataset.prev ?? matches.length) }
        gsap.to(n, {
          v: matches.length,
          duration: 0.8,
          ease: EASE.out,
          snap: { v: 1 },
          onUpdate: () => {
            if (total) total.textContent = String(n.v).padStart(2, '0')
          },
        })
      },
      [filter],
    ),
    section,
  )
  // Card hover: lift the card, slowly push into the photo.
  useGSAP(
    useCallback(
      ({ gsap }) => {
        const cards = [...(rail.current?.children ?? [])] as HTMLElement[]
        const offs = cards.map((card) => {
          const img = card.querySelector('img')
          const enter = () => {
            gsap.to(card, { y: -8, duration: 0.5, ease: EASE.out })
            gsap.to(img, { scale: 1.08, duration: 1.2, ease: EASE.out })
          }
          const leave = () => {
            gsap.to(card, { y: 0, duration: 0.7, ease: EASE.out })
            gsap.to(img, { scale: 1, duration: 1.2, ease: EASE.out })
          }
          card.addEventListener('pointerenter', enter)
          card.addEventListener('pointerleave', leave)
          return () => {
            card.removeEventListener('pointerenter', enter)
            card.removeEventListener('pointerleave', leave)
          }
        })
        return () => offs.forEach((off) => off())
      },
      [filter],
    ),
    section,
  )
  useEffect(() => {
    if (!selected) return
    const el = dialog.current
    el?.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (el && !still())
      gsap
        .timeline({ defaults: { ease: EASE.expo } })
        .fromTo(
          el,
          { y: 60, scale: 0.94, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.9 },
        )
        .fromTo(
          el.querySelector('img'),
          { scale: 1.25 },
          { scale: 1, duration: 1.4 },
          0,
        )
        .fromTo(
          el.querySelectorAll('[data-modal-content] > *'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05 },
          0.15,
        )
    return () => {
      document.body.style.overflow = old
    }
  }, [selected])
  // Gallery: each new photo fades and settles in.
  useEffect(() => {
    const img = dialog.current?.querySelector('[data-shot]')
    if (!img || still()) return
    gsap.fromTo(
      img,
      { autoAlpha: 0, scale: 1.06 },
      { autoAlpha: 1, scale: 1, duration: 0.8, ease: EASE.out },
    )
  }, [shot])
  // Closing plays the entrance backwards, then unmounts the content.
  const closeModal = () => {
    const el = dialog.current
    const done = () => {
      el?.close()
      setSelected(null)
    }
    if (!el || still()) return done()
    gsap.to(el, {
      y: 40,
      scale: 0.96,
      autoAlpha: 0,
      duration: 0.45,
      ease: EASE.inOut,
      onComplete: done,
    })
  }
  // Arrows glide one card at a time (snap paused so it can't fight the tween).
  const slide = (dir: number) => {
    const el = rail.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const left = Math.max(
      0,
      Math.min(
        el.scrollLeft + dir * (card.offsetWidth + gap),
        el.scrollWidth - el.clientWidth,
      ),
    )
    if (still()) return el.scrollTo({ left })
    el.style.scrollSnapType = 'none'
    gsap.to(el, {
      scrollLeft: left,
      duration: 0.9,
      ease: EASE.inOut,
      onComplete: () => {
        el.style.scrollSnapType = ''
      },
    })
  }
  return (
    <Section id="modelos" spacing="lg" className={s.catalog_home_wrap}>
      <div ref={section}>
        <Container className={s.catalog_home_layout}>
          <div className={s.catalog_home_content}>
            <div className={s.catalog_home_intro}>
              <Heading size="h3">
                Um novo jeito
                <br />
                de ir e vir.
              </Heading>
              <Text>
                Da primeira volta ao caminho de todo dia. Tem uma Life para o
                seu estilo de vida.
              </Text>
            </div>
            <div className={s.catalog_home_stat}>
              <Heading
                as="h3"
                size="display"
                data-total
                data-prev={matches.length}
              >
                {String(matches.length).padStart(2, '0')}
              </Heading>
              <Text>
                {filter === 'Todos' ? 'modelos' : filter.toLowerCase()} no
                catálogo da Life Eletric
              </Text>
            </div>
            <div className={s.catalog_home_controls}>
              <div
                role="group"
                aria-label="Filtrar modelos"
                className={s.catalog_home_filters}
              >
                {['Todos', 'E-bikes', 'Scooters'].map((item) => (
                  <Button
                    key={item}
                    variant={filter === item ? 'primary' : 'secondary'}
                    size="sm"
                    aria-pressed={filter === item}
                    onClick={() => {
                      const total = count()
                      if (total) total.dataset.prev = String(matches.length)
                      setFilter(item)
                      rail.current?.scrollTo({ left: 0 })
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </div>
              <div className={s.catalog_home_arrows}>
                <Button
                  variant="secondary"
                  size="sm"
                  aria-label="Modelo anterior"
                  onClick={() => slide(-1)}
                  className={s.catalog_home_prev}
                >
                  <Icon name="arrow" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  aria-label="Próximo modelo"
                  onClick={() => slide(1)}
                >
                  <Icon name="arrow" />
                </Button>
              </div>
            </div>
          </div>
          <div
            ref={rail}
            className={s.catalog_home_rail}
            aria-live="polite"
            data-rail
          >
            {matches.map((p) => (
              <button
                type="button"
                key={p.id}
                className={s.catalog_home_card}
                onClick={() => {
                  setShot(0)
                  setSelected(p)
                }}
                aria-label={`Ver detalhes da ${p.name}`}
              >
                <div className={s.catalog_home_photo}>
                  <Image
                    src={p.images[0]}
                    alt={`${p.name} — foto original da Life Eletric`}
                    fill
                    sizes="(max-width: 48rem) 80vw, 25vw"
                  />
                  <span className={s.catalog_home_badge}>
                    {p.category === 'E-bikes' ? 'E-bike' : 'Scooter'}
                  </span>
                  {!p.available && (
                    <span className={s.catalog_home_sold} data-theme="dark">
                      Esgotado
                    </span>
                  )}
                </div>
                <div className={s.catalog_home_body}>
                  <Heading as="h3" size="h6">
                    {p.name}
                  </Heading>
                  <Text size="sm">{p.headline}</Text>
                  <div className={s.catalog_home_specs}>
                    <Text size="sm">{p.motor}</Text>
                    <Text size="sm">{p.range}</Text>
                    <Text size="sm">{p.wheels}</Text>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <Text size="sm" className={s.catalog_home_note}>
            *Autonomia de referência. Nas e-bikes, com pedal assistido. Varia
            conforme peso, percurso e modo de uso.
          </Text>
        </Container>
      </div>
      <dialog
        ref={dialog}
        className={s.catalog_home_dialog}
        onCancel={(e) => {
          e.preventDefault()
          closeModal()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal()
        }}
        aria-labelledby="product-title"
      >
        {selected && (
          <div className={s.catalog_home_modal} data-theme="light">
            <div className={s.catalog_home_modal_photo}>
              <Image
                key={selected.images[shot]}
                src={selected.images[shot]}
                alt={`${selected.name} — foto ${shot + 1} de ${selected.images.length}`}
                fill
                sizes="(max-width: 48rem) 100vw, 50vw"
                data-shot
              />
              {selected.images.length > 1 && (
                <div
                  role="group"
                  aria-label="Fotos do modelo"
                  className={s.catalog_home_modal_thumbs}
                >
                  {selected.images.map((src, i) => (
                    <button
                      type="button"
                      key={src}
                      className={s.catalog_home_modal_thumb}
                      aria-label={`Ver foto ${i + 1}`}
                      aria-pressed={i === shot}
                      onClick={() => setShot(i)}
                    >
                      <Image src={src} alt="" fill sizes="3rem" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className={s.catalog_home_modal_content} data-modal-content>
              <div className={s.catalog_home_modal_top}>
                <Text size="sm">
                  {[selected.brand, selected.category]
                    .filter(Boolean)
                    .join(' · ')}
                </Text>
                <Button
                  variant="tertiary"
                  size="sm"
                  aria-label="Fechar detalhes"
                  onClick={closeModal}
                >
                  <Icon name="close" />
                </Button>
              </div>
              <Heading id="product-title" size="h3">
                {selected.name}
              </Heading>
              <Text>{selected.description}</Text>
              <div className={s.catalog_home_modal_specs}>
                <Text>{selected.motor}</Text>
                <Text>{selected.range}</Text>
                <Text>{selected.wheels}</Text>
              </div>
              <ul>
                {selected.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" />
                    <Text size="sm" as="span">
                      {f}
                    </Text>
                  </li>
                ))}
              </ul>
              <Text size="sm">
                {selected.available
                  ? 'Consulte preços e disponibilidade com a equipe.'
                  : 'Modelo esgotado no catálogo atual. Fale com a equipe sobre a próxima reposição.'}
              </Text>
              <Text size="sm">Consulte as cores disponíveis.</Text>
              <Button
                href={whatsapp(
                  `Olá! Tenho interesse na ${selected.name}. Gostaria de consultar ${selected.available ? 'preço, cores e disponibilidade' : 'a reposição e as cores'}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {selected.available
                  ? 'Quero uma proposta'
                  : 'Consultar reposição'}
                <Icon name="chat" />
              </Button>
              <Text size="sm">
                *Autonomia estimada, variável conforme as condições de uso.
              </Text>
            </div>
          </div>
        )}
      </dialog>
    </Section>
  )
}
