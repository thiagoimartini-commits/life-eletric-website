import type { Where } from 'payload'
import { STATUS } from './format'
export type LeadFilters = {
  q?: string
  status?: string
  source?: string
  model?: string
  p?: string
  page?: string
}
// Shared by the leads table and its CSV export, so both see the same rows.
export function leadWhere(f: LeadFilters): Where {
  const and: Where[] = []
  const q = f.q?.trim()
  if (q) {
    const digits = q.replace(/\D/g, '')
    and.push({
      or: [
        { name: { like: q } },
        { email: { like: q } },
        ...(digits.length >= 3 ? [{ phone: { like: digits } }] : []),
      ],
    })
  }
  if (f.status && f.status in STATUS) and.push({ status: { equals: f.status } })
  if (f.source) and.push({ source: { equals: f.source } })
  if (f.model) and.push({ interest: { like: f.model.split(' ')[0] } })
  const days = Number(f.p)
  if (days > 0)
    and.push({
      createdAt: {
        greater_than: new Date(Date.now() - days * 864e5).toISOString(),
      },
    })
  return and.length ? { and } : {}
}
export const filterQuery = (
  f: LeadFilters,
  extra: Record<string, string> = {},
) =>
  new URLSearchParams(
    Object.entries({ ...f, ...extra }).filter(([, v]) => v) as [
      string,
      string,
    ][],
  ).toString()
