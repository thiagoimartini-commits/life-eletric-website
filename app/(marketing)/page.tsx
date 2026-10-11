import { PageMotion } from '@/components/home/PageMotion'
import { HeroSection } from '@/components/home/HeroSection'
import { Catalog } from '@/components/home/Catalog'
import { Steps } from '@/components/home/Steps'
import {
  Highlights,
  Universe,
  Statement,
  Visit,
  FAQ,
  Social,
} from '@/components/home/BrandSections'
import { Contact } from '@/components/home/Contact'
export default function Home() {
  return (
    <PageMotion>
      <HeroSection />
      <Highlights />
      <Catalog />
      <Universe />
      <Statement />
      <Visit />
      <Steps />
      <FAQ />
      <Social />
      <Contact />
    </PageMotion>
  )
}
