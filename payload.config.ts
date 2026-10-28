import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { Users, FormSubmissions, PageViews } from './payload/collections/index'
import { SiteSettings } from './payload/globals/SiteSettings'
const dirname = path.dirname(fileURLToPath(import.meta.url))
export default buildConfig({
  admin: {
    user: 'users',
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(
        dirname,
        'app/(payload)/admin/importMap.js',
      ),
    },
    meta: { titleSuffix: ' — Life Eletric' },
  },
  collections: [FormSubmissions, PageViews, Users],
  globals: [SiteSettings],
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // Short idle life + keepalive so the pool doesn't hand out connections
      // Neon already dropped (suspected cause of the ~60s hangs and
      // "Connection terminated unexpectedly" after idle periods).
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
      keepAlive: true,
    },
    // Local dev shares the production Neon database, so schema changes go
    // through migrations only: `npx payload migrate:create` + `npx payload migrate`.
    push: false,
    migrationDir: path.resolve(dirname, 'payload/migrations'),
  }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
