import Image from 'next/image'
import { Container } from './Container'
import { Text } from '@/components/ui/Text'
import { Icon } from '@/components/ui/Icon'
import { instagram, maps, whatsapp } from '@/lib/catalog'
import s from './Footer.module.css'
import { getSiteSettings } from '@/lib/site-settings'
export async function Footer() {
  const settings = await getSiteSettings()
  return (
    <footer className={s.footer_wrap} data-theme="light">
      <Container>
        <div className={s.footer_layout}>
          <div className={s.footer_brand}>
            <a href="/#inicio" aria-label="Life Eletric — início">
              {/* logo-white.webp is the dark-ink version, for light backgrounds */}
              <Image
                src="/images/logo-white.webp"
                alt="Life Eletric"
                width={1028}
                height={266}
                className={s.footer_logo}
              />
            </a>
            <Text size="sm">
              Mobilidade elétrica para viver mais.
              <br />
              Revendedora oficial INOW em Florianópolis.
            </Text>
          </div>
          <nav aria-label="Explore a Life" className={s.footer_col}>
            <Text size="sm" className={s.footer_title}>
              Explore
            </Text>
            <a href="/#modelos">Nossos modelos</a>
            <a href="/#diferenciais">Por que Life?</a>
            <a href="/#universo">Viva a Life</a>
            <a href="/#duvidas">Dúvidas frequentes</a>
          </nav>
          <div className={s.footer_col}>
            <Text size="sm" className={s.footer_title}>
              Encontre a Life
            </Text>
            <Text size="sm">
              {settings?.address ||
                'Rua Nirberto Haase, 60 — Santa Mônica, Florianópolis, SC'}
              <br />
              CEP 88035-215
            </Text>
            <a href={maps} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
          </div>
          <div className={s.footer_col}>
            <Text size="sm" className={s.footer_title}>
              Contato
            </Text>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
              {settings?.phone || '(48) 98804-7390'}
            </a>
            {settings?.contactEmail && (
              <a href={`mailto:${settings.contactEmail}`}>
                {settings.contactEmail}
              </a>
            )}
            <a
              href={settings?.social?.instagram || instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              @lifeeletric.floripa
            </a>
          </div>
        </div>
        <div className={s.footer_bottom}>
          <Text size="sm">
            © {new Date().getFullYear()} Life Eletric. Todos os direitos
            reservados.
          </Text>
          <a href="/privacidade">Política de Privacidade</a>
          <div className={s.footer_social}>
            <a
              href={settings?.social?.instagram || instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Life Eletric"
            >
              <Icon name="instagram" />
            </a>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Life Eletric"
            >
              <Icon name="chat" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
