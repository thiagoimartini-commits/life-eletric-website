import type { Metadata } from 'next'
import '@/styles/globals.css'
export const metadata: Metadata = {
  title: { default: 'Painel', template: '%s · Painel Life Eletric' },
  robots: { index: false, follow: false },
}
// Own root layout: the panel never inherits the public Nav/Footer/Tracker.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light">
      <body>{children}</body>
    </html>
  )
}
