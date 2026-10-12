import type { Metadata } from 'next'
import Script from 'next/script'
import '@/styles/globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Tracker } from '@/components/layout/Tracker'
import { Motion } from '@/components/layout/Motion'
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
// Before first paint: lets CSS hide the hero/nav until their intro runs (no
// flash of the final frame). Skipped under reduced motion, and removed after
// 4s as a failsafe so content can never stay hidden if scripts fail.
const motionBoot = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion');setTimeout(function(){d.classList.remove('motion')},4000)}`
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="motion-boot" strategy="beforeInteractive">
          {motionBoot}
        </Script>
        <a href="#conteudo" className={s.skip}>
          Pular para o conteúdo
        </a>
        <Motion>
          <Nav />
          {children}
          <Footer />
        </Motion>
        <Tracker />
      </body>
    </html>
  )
}
