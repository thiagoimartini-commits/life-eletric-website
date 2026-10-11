import 'server-only'
import { unstable_cache } from 'next/cache'
export const getSiteSettings = unstable_cache(
  async () => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return null
    try {
      const [{ getPayload }, { default: config }] = await Promise.all([
        import('payload'),
        import('@payload-config'),
      ])
      const payload = await getPayload({ config })
      return await payload.findGlobal({
        slug: 'site-settings',
        overrideAccess: false,
      })
    } catch {
      return null
    }
  },
  ['site-settings'],
  { revalidate: 60 },
)
