import Image from 'next/image'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { instagram, maps, whatsapp } from '@/lib/catalog'
import s from './BrandSections.module.css'
export function Highlights() {
  return (
    <Section id="diferenciais" theme="dark" spacing="md">
      <Container>
        <div className={s.highlights_home_layout}>
          <div className={s.highlights_home_content}>
            <Text size="sm">Revendedora oficial INOW · Florianópolis</Text>
            <Heading size="h3">
              Da escolha à primeira volta, a Life está com você.
            </Heading>
          </div>
          <div className={s.highlights_home_aside}>
            <Text>
              Conte a sua rotina e a equipe compara os modelos com você. Depois,
              suporte técnico e peças originais para cada novo caminho.
            </Text>
            <Button
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              variant="tertiary"
              size="sm"
              className={s.highlights_home_btn}
            >
              Converse com a gente
            </Button>
          </div>
        </div>
        <div className={s.highlights_home_grid} data-reveal>
          {[
            [
              'shield',
              '1 ano de garantia',
              'Nas e-bikes INOW, conforme as condições de cada modelo.',
            ],
            [
              'card',
              'Parcele em até 48x',
              'Sujeito às condições da operação. Consulte também o Pix.',
            ],
            [
              'truck',
              'Entregas em todo o Brasil',
              'Retire na loja em Santa Mônica ou consulte o frete para o seu CEP.',
            ],
            [
              'tools',
              'Suporte que acompanha você',
              'Pós-venda, peças originais e uma equipe que conhece a sua elétrica.',
            ],
          ].map(([icon, title, body]) => (
            <div
              key={icon}
              className={s.highlights_home_item}
              data-reveal-item
              data-hover
            >
              <span className={s.highlights_home_icon}>
                <Icon name={icon} />
              </span>
              <Heading as="h3" size="h6">
                {title}
              </Heading>
              <Text size="sm">{body}</Text>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
export function Universe() {
  return (
    <Section id="universo" spacing="lg" className={s.universe_home_wrap}>
      <Container className={s.universe_home_layout}>
        <div className={s.universe_home_content}>
          <Text size="sm">VIVA A LIFE · 27°35′S · 48°32′W</Text>
          <Heading as="h2" size="h4" className={s.universe_home_quote}>
            “A gente nasceu em Floripa. Entre a cidade e o mar, descobriu que se
            mover pode ser a melhor parte do dia.”
          </Heading>
          <div className={s.universe_home_signature}>
            <Text size="lg">Life Eletric</Text>
            <Text size="sm">Revendedora oficial INOW · Florianópolis</Text>
          </div>
          <Text>
            Conectamos você à elétrica certa para a sua rotina. Com curadoria
            INOW, conversa de verdade e suporte para cada novo caminho.
          </Text>
          <Button
            href={whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
          >
            Encontre o seu modelo
          </Button>
          <div className={s.universe_home_stats}>
            {[
              ['100%', 'elétrica, do seu jeito'],
              ['até 1000 W', 'de potência nos modelos'],
              ['Samsung', 'baterias de lítio nas e-bikes'],
            ].map(([title, label]) => (
              <div key={title}>
                <Heading as="h3" size="h5" data-count>
                  {title}
                </Heading>
                <Text size="sm">{label}</Text>
              </div>
            ))}
          </div>
        </div>
        <div className={s.universe_home_photo}>
          <Image
            src="/images/lifestyle.webp"
            alt="E-bike INOW preta estacionada em frente à Life Eletric"
            fill
            sizes="(max-width: 48rem) 100vw, 50vw"
          />
        </div>
      </Container>
    </Section>
  )
}
export function Statement() {
  return (
    <Section spacing="lg">
      <Container>
        <Heading
          size="h1"
          className={s.statement_home_heading}
          data-scrub-words
        >
          Mobilidade elétrica
          <br />
          <span>com gente de verdade.</span>
        </Heading>
      </Container>
    </Section>
  )
}
export function Visit() {
  return (
    <Section id="visite" spacing="md">
      <Container className={s.visit_home_layout}>
        <div className={s.visit_home_content}>
          <Heading size="h4">
            Sua próxima volta
            <br />
            começa aqui.
          </Heading>
          <Heading as="h3" size="h4" className={s.visit_home_muted}>
            Venha conhecer
            <br />
            de perto.
          </Heading>
        </div>
        <div className={s.visit_home_media} data-reveal>
          <div className={s.visit_home_photo} data-reveal-item>
            <Image
              src="/images/store.webp"
              alt="Equipe Life Eletric e bicicleta INOW na loja"
              fill
              sizes="(max-width: 48rem) 100vw, 33vw"
            />
          </div>
          <div
            className={s.visit_home_card}
            data-theme="light"
            data-reveal-item
            data-hover
          >
            <div className={s.visit_home_card_row}>
              <Text size="sm">Rua Nirberto Haase, 60</Text>
              <span className={s.visit_home_tag}>Loja</span>
            </div>
            <div className={s.visit_home_card_row}>
              <Text size="sm">
                <Icon name="location" /> Santa Mônica · Florianópolis, SC
              </Text>
            </div>
            <a
              className={s.visit_home_card_cta}
              href={whatsapp(
                'Olá! Gostaria de combinar uma visita à Life Eletric. Quais são os horários e modelos disponíveis?',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={s.visit_home_card_icon}>
                <Icon name="chat" />
              </span>
              Combine sua visita
              <Icon name="diagonal" />
            </a>
          </div>
        </div>
        <div className={s.visit_home_aside}>
          <Text>
            Veja os detalhes, compare os modelos e encontre a sua elétrica com a
            nossa equipe. Combine pelo WhatsApp para confirmar horários, cores e
            modelos disponíveis.
          </Text>
          <a
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            className={s.visit_home_link}
          >
            Como chegar <Icon name="arrow" />
          </a>
        </div>
      </Container>
    </Section>
  )
}
const faqs = [
  [
    'Qual modelo combina com a minha rotina?',
    'Pense no trajeto que você faz, no espaço para guardar e no conforto que procura. A V20 MINI tem aro 16 e motor de 750 W; a V40 PRO tem aro 20 e motor de 1000 W. Conte sua rotina à equipe e compare as opções antes de escolher.',
  ],
  [
    'Qual é a autonomia das elétricas?',
    'O catálogo informa cerca de 60 km ou mais com pedal assistido para a maioria das e-bikes e 120 km ou mais para a V35 com duas baterias. Para a scooter X11, a referência é de até 45 km. Peso, inclinações, velocidade, pressão dos pneus e modo de uso alteram esses resultados.',
  ],
  [
    'Como funciona o carregamento?',
    'Utilize o carregador indicado pelo fabricante e siga o manual do modelo. A scooter X11 tem bateria removível e carregador bivolt para tomada comum. Para as e-bikes, confirme tensão e instruções com a nossa equipe.',
  ],
  [
    'Vocês entregam fora de Florianópolis?',
    'Sim. A Life Eletric atende todo o Brasil. Fale com a equipe para consultar frete, prazo e disponibilidade para o seu CEP.',
  ],
  [
    'Como funcionam a garantia e o suporte?',
    'As e-bikes INOW têm um ano de garantia conforme as condições do fabricante. Nossa equipe oferece suporte técnico e orientação sobre peças originais. Peça os termos e as recomendações de manutenção do modelo escolhido.',
  ],
  [
    'Posso conhecer os modelos na loja?',
    'Sim. Estamos na Rua Nirberto Haase, 60, Santa Mônica, Florianópolis. Combine a sua visita pelo WhatsApp para confirmar horários, cores e modelos disponíveis.',
  ],
]
export function FAQ() {
  return (
    <Section id="duvidas" spacing="lg">
      <Container size="sm">
        <div className={s.faq_home_content}>
          <Heading size="h2">Dúvidas? Vamos por partes.</Heading>
          <Text>A gente ajuda a deixar o caminho mais claro.</Text>
        </div>
        <div className={s.faq_home_layout} data-reveal>
          {faqs.map(([q, a]) => (
            <details
              className={s.faq_home_item}
              name="faq"
              key={q}
              data-reveal-item
            >
              <summary>
                {q}
                <Icon name="plus" />
              </summary>
              <Text>{a}</Text>
            </details>
          ))}
        </div>
        <div className={s.faq_home_btn_wrap}>
          <Button
            href={whatsapp('Olá! Tenho uma dúvida sobre as elétricas da Life.')}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Converse com a gente <Icon name="chat" />
          </Button>
        </div>
      </Container>
    </Section>
  )
}
export function Social() {
  const tiles = [
    ['instagram', 'Instagram', instagram],
    ['chat', 'WhatsApp', whatsapp()],
    ['location', 'Como chegar', maps],
    ['bolt', 'Modelos', '/#modelos'],
    [
      'tools',
      'Pós-venda',
      whatsapp('Olá! Preciso de suporte com a minha elétrica.'),
    ],
    ['plus', 'Dúvidas', '/#duvidas'],
  ]
  return (
    <Section spacing="xs">
      <Container>
        <div className={s.social_home_layout} data-theme="dark">
          <div className={s.social_home_content}>
            <Heading size="h4">
              A vida acontece lá fora.
              <br />A Life está por perto.
            </Heading>
            <Text>
              Novidades e caminhos em duas rodas: @lifeeletric.floripa
            </Text>
          </div>
          <div className={s.social_home_tiles} data-reveal>
            {tiles.map(([icon, label, href]) => {
              const external = href.startsWith('http')
              return (
                <a
                  key={label}
                  href={href}
                  className={s.social_home_tile}
                  data-reveal-item
                  data-hover
                  {...(external && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                >
                  <span className={s.social_home_tile_icon}>
                    <Icon name={icon} />
                  </span>
                  {label}
                </a>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
