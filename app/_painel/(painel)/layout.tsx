import type { Metadata } from 'next'
import '@/styles/globals.css'
export const metadata: Metadata = {
  title: { default: 'Painel', template: '%s · Painel Life Eletric' },
  robots: { index: false, follow: false },
}
// Own root layout: the panel never inherits the public Nav/Footer/Tracker.
// Theme goes on <body>, not <html>: globals.css has a later
// `:root, [data-theme='light']` override block that would beat the dark
// theme on the root element (white cards, dark text on dark buttons).
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body data-theme="dark">{children}</body>
    </html>
  )
}
