import config from '@payload-config'
import '@payloadcms/next/css'
import './custom.css'
import { RootLayout, handleServerFunctions } from '@payloadcms/next/layouts'
import type { ServerFunctionClient } from 'payload'
import { importMap } from './admin/importMap'
const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}
export default function Layout({ children }: { children: React.ReactNode }) {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)
    return (
      <html lang="pt-BR">
        <body>
          <main className="setup">
            <h1>Painel Life Eletric</h1>
            <p>
              Configure DATABASE_URL e PAYLOAD_SECRET no ambiente para conectar
              o painel ao Neon.
            </p>
            <p>O site público pode ser navegado normalmente.</p>
            <a href="/">Voltar ao site</a>
          </main>
        </body>
      </html>
    )
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  )
}
