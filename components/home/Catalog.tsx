'use client'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { products, whatsapp, type Product } from '@/lib/catalog'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import s from './Catalog.module.css'
export function Catalog() {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState<Product | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const matches = products.filter(
    (p) => filter === 'Todos' || p.category === filter,
  )
  useEffect(() => {
    if (selected) {
      dialog.current?.showModal()
      const old = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = old
      }
    } else dialog.current?.close()
  }, [selected])
  const slide = (dir: number) => {
    const el = rail.current
    const card = el?.firstElementChild as HTMLElement | null
    if (el && card)
      el.scrollBy({ left: dir * card.offsetWidth, behavior: 'smooth' })
  }
  return (
    <Section id="modelos" spacing="lg" className={s.catalog_home_wrap}>
      <Container className={s.catalog_home_layout}>
        <div className={s.catalog_home_content}>
          <div className={s.catalog_home_intro}>
            <Heading size="h3">
              Um novo jeito
              <br />
              de ir e vir.
            </Heading>
            <Text>
              Da primeira volta ao caminho de todo dia. Tem uma Life para o seu
              estilo de vida.
            </Text>
          </div>
          <div className={s.catalog_home_stat}>
            <Heading as="h3" size="display">
              {String(matches.length).padStart(2, '0')}
            </Heading>
            <Text>
              {filter === 'Todos' ? 'modelos' : filter.toLowerCase()} INOW no
              catálogo da revendedora oficial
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
          data-reveal
        >
          {matches.map((p) => (
            <button
              type="button"
              key={p.id}
              className={s.catalog_home_card}
              onClick={() => setSelected(p)}
              aria-label={`Ver detalhes da ${p.name}`}
              data-reveal-item
            >
              <div className={s.catalog_home_photo}>
                <Image
                  src={`/images/${p.image}.webp`}
                  alt={`${p.name} — foto original da Life Eletric`}
                  fill
                  sizes="(max-width: 48rem) 80vw, 25vw"
                />
                <span className={s.catalog_home_badge}>
                  {p.category === 'E-bikes' ? 'E-bike' : 'Scooter'}
                </span>
                {!p.available && (
                  <span className={s.catalog_home_sold}>Esgotado</span>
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
      <dialog
        ref={dialog}
        className={s.catalog_home_dialog}
        onCancel={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null)
        }}
        aria-labelledby="product-title"
      >
        {selected && (
          <div className={s.catalog_home_modal} data-theme="light">
            <div className={s.catalog_home_modal_photo}>
              <Image
                src={`/images/${selected.image}.webp`}
                alt={selected.name}
                fill
                sizes="50vw"
              />
            </div>
            <div className={s.catalog_home_modal_content}>
              <div className={s.catalog_home_modal_top}>
                <Text size="sm">INOW · {selected.category}</Text>
                <Button
                  variant="tertiary"
                  size="sm"
                  aria-label="Fechar detalhes"
                  onClick={() => setSelected(null)}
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
                  ? 'Consulte preços, cores e disponibilidade com a equipe.'
                  : 'Modelo esgotado no catálogo atual. Fale com a equipe sobre a próxima reposição.'}
              </Text>
              <Button
                href={whatsapp(
                  `Olá! Tenho interesse na ${selected.name}. Gostaria de consultar ${selected.available ? 'preço e disponibilidade' : 'a reposição'}.`,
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
