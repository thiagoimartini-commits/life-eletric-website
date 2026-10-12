import type { FormSubmission } from '@/payload-types'
export const TZ = 'America/Sao_Paulo'
const num = new Intl.NumberFormat('pt-BR')
const pct = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
})
export const formatNumber = (n: number) => num.format(n)
export const formatPercent = (n: number) => pct.format(n)
export const formatDateTime = (d: string) =>
  new Date(d).toLocaleString('pt-BR', {
    timeZone: TZ,
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
export const formatDay = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  })
export function timeAgo(d: string) {
  const min = Math.round((Date.now() - new Date(d).getTime()) / 60000)
  if (min < 1) return 'agora'
  if (min < 60) return `há ${min} min`
  if (min < 1440) return `há ${Math.round(min / 60)} h`
  return `há ${Math.round(min / 1440)} d`
}
/** Relative change vs. the previous period; null when there is no baseline. */
export const delta = (cur: number, prev: number) =>
  prev ? (cur - prev) / prev : null
export const PERIODS = [
  ['7', '7 dias'],
  ['30', '30 dias'],
  ['90', '90 dias'],
  ['365', '12 meses'],
] as const
export function parsePeriod(v: unknown) {
  const days = Number(v)
  return PERIODS.some(([p]) => Number(p) === days) ? days : 30
}
export type Status = NonNullable<FormSubmission['status']>
export type Tone =
  'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger'
// Typed on the union, so a new status without a label/tone fails the build.
export const STATUS: Record<Status, { label: string; tone: Tone }> = {
  new: { label: 'Novo', tone: 'brand' },
  reviewing: { label: 'Em análise', tone: 'info' },
  contacted: { label: 'Contatado', tone: 'info' },
  'in-progress': { label: 'Em andamento', tone: 'warning' },
  converted: { label: 'Convertido', tone: 'success' },
  closed: { label: 'Fechado', tone: 'neutral' },
}
export const SOURCE_LABEL: Record<string, string> = {
  direto: 'Direto',
  busca: 'Busca',
  social: 'Redes sociais',
  'outros sites': 'Outros sites',
  manual: 'Cadastro manual',
}
export const sourceLabel = (s?: string | null) =>
  s ? (SOURCE_LABEL[s] ?? s) : 'Sem origem'
export const whatsappLink = (phone: string) =>
  `https://wa.me/${phone.startsWith('55') ? phone : `55${phone}`}`
export function formatPhone(p: string) {
  const d = p.replace(/^55(?=\d{10,11}$)/, '')
  return d.length === 11
    ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
    : d.length === 10
      ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
      : p
}
