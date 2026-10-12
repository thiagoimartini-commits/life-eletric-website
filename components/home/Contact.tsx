'use client'
import { useActionState, useCallback, useRef } from 'react'
import { submitContact } from '@/app/actions/submitContact'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Icon } from '@/components/ui/Icon'
import { whatsapp } from '@/lib/catalog'
import { useGSAP } from '@/hooks/useGSAP'
import { EASE } from '@/lib/gsap'
import s from './Contact.module.css'
export function Contact() {
  const [state, action, pending] = useActionState(submitContact, {
    success: false,
    message: '',
  })
  const form = useRef<HTMLFormElement>(null)
  // Each answer from the server slides in; success also pulses the button.
  useGSAP(
    useCallback(
      ({ gsap }) => {
        if (!state.message) return
        gsap.fromTo(
          form.current!.querySelector('[role="status"]'),
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, ease: EASE.expo },
        )
        if (state.success)
          gsap.fromTo(
            form.current!.querySelector('button[type="submit"]'),
            { scale: 0.92 },
            { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' },
          )
      },
      [state],
    ),
    form,
  )
  return (
    <Section id="contato" spacing="lg">
      <Container className={s.contact__grid}>
        <div className={s.contact__content}>
          <Heading size="h2">Vamos colocar a sua vida em movimento?</Heading>
          <Text size="lg">
            Conte o que você procura. A gente te ajuda a encontrar a elétrica
            certa, sem pressa e sem compromisso.
          </Text>
          <div className={s.contact__actions}>
            <Button
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              Falar no WhatsApp
            </Button>
            <Button href="#modelos" variant="secondary" size="sm">
              Ver os modelos
            </Button>
          </div>
        </div>
        <div className={s.contact__formWrap}>
          <Heading as="h3" size="h5">
            Comece uma conversa.
          </Heading>
          <Text size="sm">Deixe seu contato para a equipe da Life.</Text>
          <form ref={form} action={action} className={s.contact__form}>
            <Input
              id="name"
              name="name"
              label="Seu nome"
              autoComplete="name"
              placeholder="Como podemos te chamar?"
              required
              minLength={2}
              maxLength={100}
            />
            <Input
              id="phone"
              name="phone"
              label="WhatsApp"
              autoComplete="tel"
              type="tel"
              placeholder="(48) 99999-9999"
              required
              minLength={10}
              maxLength={20}
            />
            <Input
              id="email"
              name="email"
              label="E-mail"
              autoComplete="email"
              type="email"
              placeholder="voce@email.com"
              required
              maxLength={150}
            />
            <Input
              id="interest"
              name="interest"
              label="Qual modelo chamou sua atenção?"
              placeholder="Modelo ou o que você procura (opcional)"
              maxLength={500}
            />
            <div hidden aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <label className={s.contact__consent}>
              <input type="checkbox" name="consent" required />
              <Text as="span" size="sm">
                Concordo em receber uma resposta da Life Eletric para este
                contato, conforme a{' '}
                <a href="/privacidade">Política de Privacidade</a>.
              </Text>
            </label>
            <Button type="submit" isLoading={pending}>
              Enviar meu contato <Icon name="arrow" />
            </Button>
            {state.message && (
              <Text size="sm" role="status">
                {state.message}
              </Text>
            )}
          </form>
        </div>
      </Container>
    </Section>
  )
}
