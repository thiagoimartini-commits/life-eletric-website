import { classify, clientIp, device, isBot, visitorId } from '@/lib/analytics'
// Receives navigator.sendBeacon() page views from components/layout/Tracker.
export async function POST(req: Request) {
  const ua = req.headers.get('user-agent') || ''
  if (isBot(ua) || !process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)
    return new Response(null, { status: 204 })
  let body: { path?: unknown; ref?: unknown; utm?: unknown; landing?: unknown }
  try {
    body = JSON.parse(await req.text())
  } catch {
    return new Response(null, { status: 400 })
  }
  const path = typeof body.path === 'string' ? body.path.slice(0, 200) : ''
  if (!path.startsWith('/')) return new Response(null, { status: 400 })
  let ref = ''
  try {
    if (typeof body.ref === 'string' && body.ref)
      ref = new URL(body.ref).hostname
  } catch {}
  if (ref === new URL(req.url).hostname) ref = ''
  const landing = body.landing === true
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  const payload = await getPayload({ config })
  await payload.create({
    collection: 'page-views',
    data: {
      path,
      landing,
      referrer: ref || null,
      source: landing
        ? classify(ref, typeof body.utm === 'string' ? body.utm : '')
        : null,
      device: device(ua),
      visitor: visitorId(clientIp(req.headers), ua),
    },
  })
  return new Response(null, { status: 204 })
}
