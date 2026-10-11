import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'
type Props = {
  params: Promise<{ segments: string[] }>
  searchParams: Promise<Record<string, string | string[]>>
}
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params, searchParams }: Props) {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)
    return { title: 'Painel — Life Eletric' }
  return generatePageMetadata({ config, params, searchParams })
}
export default function Page({ params, searchParams }: Props) {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return null
  return RootPage({ config, params, searchParams, importMap })
}
