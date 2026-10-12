import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { whatsapp } from '@/lib/catalog'
import s from './page.module.css'
export const metadata = { title: 'Privacidade' }
export default function Privacy() {
  return (
    <main id="conteudo">
      <Section spacing="xl">
        <Container size="sm" className={s.privacy}>
          <Heading as="h1" size="h2">
            Sua privacidade
            <br />
            faz parte do cuidado.
          </Heading>
          <Text>
            Ao enviar o formulário, você compartilha nome, e-mail, WhatsApp e,
            se preencher, seu interesse. A Life Eletric usa essas informações
            para responder à solicitação e acompanhar o atendimento.
          </Text>
          <Heading size="h5">Como os dados são tratados</Heading>
          <Text>
            Os contatos são armazenados no banco de dados do site, com acesso
            restrito à equipe autorizada. O envio do formulário depende do seu
            consentimento.
          </Text>
          <Heading size="h5">Serviços utilizados</Heading>
          <Text>
            A estrutura do site utiliza Vercel para hospedagem e Neon para o
            banco de dados. Ao abrir WhatsApp, Instagram ou Google Maps, você
            passa a utilizar um serviço externo, com suas próprias políticas de
            privacidade.
          </Text>
          <Heading size="h5">Cookies e navegação</Heading>
          <Text>
            O site não usa cookies de publicidade nem ferramentas de terceiros
            para analisar a navegação. Para saber quantas pessoas nos visitam,
            ele registra de forma anônima a página acessada, o site de origem e
            o tipo de aparelho. O endereço IP não é armazenado: ele gera apenas
            um código diário que não identifica você.
          </Text>
          <Heading size="h5">Fale com a Life</Heading>
          <Text>
            Você pode solicitar informações, correção ou exclusão dos seus
            dados, ou retirar o consentimento para contato, pelo WhatsApp da
            Life Eletric. Os dados são mantidos enquanto necessários para o
            atendimento e para o cumprimento das obrigações aplicáveis.
          </Text>
          <Button
            href={whatsapp(
              'Olá! Gostaria de falar sobre meus dados pessoais enviados pelo site.',
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar sobre privacidade
          </Button>
          <Button href="/" variant="secondary">
            Voltar para o site
          </Button>
        </Container>
      </Section>
    </main>
  )
}
