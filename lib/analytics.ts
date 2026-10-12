import { createHash } from 'node:crypto'
// Cookieless visitor id: same person + same day → same hash. The IP is only
// hashed, never stored, and the daily salt makes days unlinkable.
export function visitorId(ip: string, ua: string, date = new Date()) {
  const day = date.toISOString().slice(0, 10)
  return createHash('sha256')
    .update(`${process.env.PAYLOAD_SECRET}|${day}|${ip}|${ua}`)
    .digest('hex')
    .slice(0, 16)
}
export function clientIp(headers: Headers) {
  return (
    headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    headers.get('x-real-ip') ||
    ''
  )
}
export const isBot = (ua: string) =>
  !ua ||
  /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget/i.test(ua)
export function device(ua: string) {
  if (/ipad|tablet/i.test(ua)) return 'tablet'
  return /mobi|android|iphone/i.test(ua) ? 'mobile' : 'desktop'
}
const search = /(^|\.)(google|bing|yahoo|duckduckgo|ecosia|yandex|baidu)\./
const social =
  /(^|\.)(instagram|facebook|fb|t|x|twitter|whatsapp|wa|linkedin|tiktok|youtube|pinterest|threads)\.(com|me|co|net)$/
// Traffic source for a landing view: UTM wins, then the referrer's domain.
export function classify(referrerHost: string, utm: string) {
  if (utm) return utm.toLowerCase().slice(0, 40)
  if (!referrerHost) return 'direto'
  if (search.test(referrerHost)) return 'busca'
  if (social.test(referrerHost) || referrerHost.startsWith('l.instagram'))
    return 'social'
  return 'outros sites'
}
