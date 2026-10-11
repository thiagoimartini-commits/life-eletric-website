import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import sharp from 'sharp'
import {
  Users,
  Media,
  Posts,
  FormSubmissions,
  NotificationRecipients,
} from './payload/collections/index'
import { SiteSettings } from './payload/globals/SiteSettings'
const dirname = path.dirname(fileURLToPath(import.meta.url))
export default buildConfig({
  admin: {
    user: 'users',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' — Life Eletric' },
    components: {
      beforeDashboard: [
        '@/payload/components/WelcomeDashboard#WelcomeDashboard',
      ],
      beforeNavLinks: [
        '@/payload/components/DashboardNavLink#DashboardNavLink',
      ],
    },
    dashboard: { widgets: [], defaultLayout: [] },
  },
  collections: [Posts, Media, FormSubmissions, NotificationRecipients, Users],
  globals: [SiteSettings],
  secret: process.env.PAYLOAD_SECRET || '',
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Local dev shares the production Neon database, so schema changes go
    // through migrations only: `npx payload migrate:create` + `npx payload migrate`.
    push: false,
    migrationDir: path.resolve(dirname, 'payload/migrations'),
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    vercelBlobStorage({
      enabled: !!process.env.BLOB_READ_WRITE_TOKEN,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
