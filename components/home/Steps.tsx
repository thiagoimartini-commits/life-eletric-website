'use client'
import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Icon } from '@/components/ui/Icon'
import { useGSAP } from '@/hooks/useGSAP'
import { EASE } from '@/lib/gsap'
import s from './Steps.module.css'
const steps = [
  [
    'Converse',
    'chat',
    'Chame a equipe no WhatsApp e conte como é a sua rotina, seus trajetos e o que você procura.',
  ],
  [
    'Compare',
    'bolt',
    'Motor, autonomia, aro e conforto lado a lado, para escolher com clareza entre os modelos INOW.',
  ],
  [
    'Conheça',
    'location',
    'Venha à loja em Santa Mônica ver os detalhes de perto. Combine a visita para confirmar modelos e cores.',
  ],
  [
    'Receba',
    'truck',
    'Retire na loja ou receba em qualquer lugar do Brasil, com suporte técnico e peças originais no pós-venda.',
  ],
]
export function Steps() {
  const [active, setActive] = useState(0)
  const card = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  // Each step change: the text opens, the photo breathes, the card swaps in.
  useGSAP(
    useCallback(
      ({ gsap }) => {
        if (first.current) {
          first.current = false
          return
        }
        const q = gsap.utils.selector(box)
        gsap
          .timeline({ defaults: { ease: EASE.expo } })
          .from(q('li[data-active="true"] p'), {
            height: 0,
            autoAlpha: 0,
            y: 12,
            duration: 0.8,
            clearProps: 'height',
          })
          .fromTo(q('img'), { scale: 1.08 }, { scale: 1, duration: 1.4 }, 0)
          .from(
            card.current,
            { y: 30, autoAlpha: 0, scale: 0.94, duration: 0.8 },
            0.1,
          )
          .from(
            q('[data-step-icon]'),
            { rotate: -90, scale: 0.4, duration: 0.9 },
            0.2,
          )
      },
      [active],
    ),
    box,
  )
  const [title, icon] = steps[active]
  return (
    <Section spacing="xs">
      <Container>
        <div ref={box} className={s.steps_home_layout} data-theme="dark">
          <div className={s.steps_home_content}>
            <Heading size="h3">
              Como ter a sua Life
              <br />
              em quatro passos.
            </Heading>
            <ol className={s.steps_home_list}>
              {steps.map(([label, , body], i) => (
                <li key={label} data-active={i === active}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={i === active}
                  >
                    <span>0{i + 1}.</span>
                    {label}
                  </button>
                  {i === active && <Text>{body}</Text>}
                </li>
              ))}
            </ol>
          </div>
          <div className={s.steps_home_media}>
            <Image
              src="/images/v40-detail.webp"
              alt="Detalhe da suspensão e do quadro de uma e-bike INOW"
              fill
              sizes="(max-width: 48rem) 100vw, 50vw"
            />
            <div ref={card} className={s.steps_home_card} data-theme="light">
              <span className={s.steps_home_card_icon} data-step-icon>
                <Icon name={icon} />
              </span>
              <div>
                <Text size="sm">Passo 0{active + 1}</Text>
                <Text size="lg" className={s.steps_home_card_title}>
                  {title}
                </Text>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
