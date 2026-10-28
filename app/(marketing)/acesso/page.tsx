import type { Metadata } from 'next'
import Image from 'next/image'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { LoginForm } from './LoginForm'
import s from './page.module.css'
export const metadata: Metadata = {
  title: 'Acesso ao painel',
  robots: { index: false, follow: false },
}
export default function Acesso() {
  return (
    <main id="conteudo">
      <Section theme="light" spacing="xs" className={s.login_acesso_wrap}>
        <Container size="full">
          <div className={s.login_acesso_layout}>
            <div className={s.login_acesso_visual} data-theme="dark">
              <Image
                src="/images/hero.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 48rem) 100vw, 50vw"
                className={s.login_acesso_image}
              />
              <div className={s.login_acesso_shade} />
              <div className={s.login_acesso_content}>
                <Heading as="h1" size="h2" className={s.login_acesso_heading}>
                  Painel Life Eletric
                </Heading>
                <Text size="lg" className={s.login_acesso_paragraph}>
                  Clientes, contatos, visitas ao site e dados da loja em um só
                  lugar.
                </Text>
              </div>
            </div>
            <div className={s.login_acesso_form_wrap}>
              <LoginForm />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
