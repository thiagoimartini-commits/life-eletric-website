import type { Metadata } from 'next'
import '@/styles/globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Tracker } from '@/components/layout/Tracker'
import s from './layout.module.css'
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://lifeeletric.com',
  ),
  title: {
    default: 'Life Eletric — A vida pede movimento.',
    template: '%s | Life Eletric',
  },
  description:
    'E-bikes e scooters elétricas INOW em Florianópolis. Encontre o modelo para a sua rotina, com suporte especializado e entrega para todo o Brasil.',
  openGraph: {
    title: 'Life Eletric — A vida pede movimento.',
    description:
      'De Floripa para o seu próximo destino. Conheça as elétricas INOW.',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/images/hero.webp', width: 1536, height: 1024 }],
  },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light">
      <body>
        <a href="#conteudo" className={s.skip}>
          Pular para o conteúdo
        </a>
        <Nav />
        {children}
        <Footer />
        <Tracker />
      </body>
    </html>
  )
}
