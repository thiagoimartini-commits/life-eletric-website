import 'server-only'
import type { Payload } from 'payload'
import { products } from '@/lib/catalog'
import { TZ, type Status } from './format'
// Aggregates run as raw SQL on Payload's own pool: the Local API has no GROUP BY.
// ponytail: computed per request; add rollup tables if page_views reaches millions.
type Row = Record<string, unknown>
async function q<T extends Row>(
  payload: Payload,
  text: string,
  params: unknown[] = [],
) {
  return (await payload.db.pool.query<T>(text, params)).rows
}
const n = (v: unknown) => Number(v) || 0
export type Item = { label: string; n: number }
export function range(days: number) {
  const to = Date.now()
  const from = new Date(to - days * 864e5)
  const prev = new Date(to - 2 * days * 864e5)
  return { from, prev }
}
export async function getKpis(payload: Payload, days: number) {
  const { from, prev } = range(days)
  const [[v], [l]] = await Promise.all([
    q(
      payload,
      `select
        count(*) filter (where created_at >= $1) views,
        count(*) filter (where created_at < $1) views_prev,
        count(distinct visitor) filter (where created_at >= $1) visitors,
        count(distinct visitor) filter (where created_at < $1) visitors_prev,
        count(*) filter (where landing and created_at >= $1) sessions,
        count(*) filter (where landing and created_at < $1) sessions_prev
      from page_views where created_at >= $2`,
      [from, prev],
    ),
    q(
      payload,
      `select
        count(*) filter (where created_at >= $1) leads,
        count(*) filter (where created_at < $1) leads_prev,
        count(*) filter (where created_at >= $1 and status = 'converted') won,
        count(*) filter (where created_at < $1 and status = 'converted') won_prev
      from form_submissions where created_at >= $2`,
      [from, prev],
    ),
  ])
  const k = Object.fromEntries(
    Object.entries({ ...v, ...l }).map(([key, val]) => [key, n(val)]),
  ) as Record<
    | 'views'
    | 'views_prev'
    | 'visitors'
    | 'visitors_prev'
    | 'sessions'
    | 'sessions_prev'
    | 'leads'
    | 'leads_prev'
    | 'won'
    | 'won_prev',
    number
  >
  const rate = (a: number, b: number) => (b ? a / b : 0)
  return {
    ...k,
    conversion: rate(k.leads, k.visitors),
    conversion_prev: rate(k.leads_prev, k.visitors_prev),
    pagesPerSession: rate(k.views, k.sessions),
    pagesPerSession_prev: rate(k.views_prev, k.sessions_prev),
  }
}
export type Day = {
  day: string
  views: number
  visitors: number
  leads: number
}
export async function getDaily(payload: Payload, days: number): Promise<Day[]> {
  const rows = await q(
    payload,
    `with days as (
       select generate_series(
         date_trunc('day', $1::timestamptz at time zone '${TZ}'),
         date_trunc('day', now() at time zone '${TZ}'),
         interval '1 day')::date d
     ), v as (
       select (created_at at time zone '${TZ}')::date d, count(*) views, count(distinct visitor) visitors
       from page_views where created_at >= $1 group by 1
     ), l as (
       select (created_at at time zone '${TZ}')::date d, count(*) leads
       from form_submissions where created_at >= $1 group by 1
     )
     select to_char(days.d, 'YYYY-MM-DD') as day, v.views, v.visitors, l.leads
     from days left join v on v.d = days.d left join l on l.d = days.d
     order by 1`,
    [range(days).from],
  )
  return rows.map((r) => ({
    day: String(r.day),
    views: n(r.views),
    visitors: n(r.visitors),
    leads: n(r.leads),
  }))
}
const items = (rows: Row[]): Item[] =>
  rows.map((r) => ({ label: String(r.label ?? ''), n: n(r.n) }))
export async function getBreakdowns(payload: Payload, days: number) {
  const p = [range(days).from]
  const [sources, pages, referrers, devices, leadSources, hours, weekdays] =
    await Promise.all([
      q(
        payload,
        `select coalesce(source, 'direto') label, count(*) n from page_views where landing and created_at >= $1 group by 1 order by 2 desc`,
        p,
      ),
      q(
        payload,
        `select path label, count(*) n from page_views where created_at >= $1 group by 1 order by 2 desc limit 8`,
        p,
      ),
      q(
        payload,
        `select referrer label, count(*) n from page_views where landing and referrer is not null and created_at >= $1 group by 1 order by 2 desc limit 8`,
        p,
      ),
      q(
        payload,
        `select coalesce(device, 'desktop') label, count(distinct visitor) n from page_views where created_at >= $1 group by 1 order by 2 desc`,
        p,
      ),
      q(
        payload,
        `select coalesce(source, 'direto') label, count(*) n from form_submissions where created_at >= $1 group by 1 order by 2 desc`,
        p,
      ),
      q(
        payload,
        `select extract(hour from created_at at time zone '${TZ}')::int label, count(*) n from page_views where created_at >= $1 group by 1`,
        p,
      ),
      q(
        payload,
        `select extract(isodow from created_at at time zone '${TZ}')::int label, count(*) n from page_views where created_at >= $1 group by 1`,
        p,
      ),
    ])
  const fill = (rows: Row[], size: number, offset: number) => {
    const out = Array.from({ length: size }, () => 0)
    for (const r of rows) out[n(r.label) - offset] = n(r.n)
    return out
  }
  return {
    sources: items(sources),
    pages: items(pages),
    referrers: items(referrers),
    devices: items(devices),
    leadSources: items(leadSources),
    hours: fill(hours, 24, 0),
    weekdays: fill(weekdays, 7, 1),
  }
}
export async function getPipeline(payload: Payload) {
  const rows = await q(
    payload,
    `select status label, count(*) n,
       count(*) filter (where status = 'new' and created_at < now() - interval '24 hours') stale
     from form_submissions group by 1`,
  )
  const by = Object.fromEntries(rows.map((r) => [String(r.label), n(r.n)]))
  return {
    by: by as Partial<Record<Status, number>>,
    stale: rows.reduce((s, r) => s + n(r.stale), 0),
    total: rows.reduce((s, r) => s + n(r.n), 0),
  }
}
/** Leads per catalog model, matched on the free-text "interest" field. */
export async function getModels(
  payload: Payload,
  days: number,
): Promise<Item[]> {
  const rows = await q(
    payload,
    `select interest from form_submissions where created_at >= $1 and interest <> ''`,
    [range(days).from],
  )
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  return products
    .map((p) => {
      const key = norm(p.name.split(' ')[0])
      return {
        label: p.name,
        n: rows.filter((r) => norm(String(r.interest)).includes(key)).length,
      }
    })
    .filter((i) => i.n)
    .sort((a, b) => b.n - a.n)
}
/** How many times each e-mail has contacted us — repeat customers. */
export async function getContactCounts(payload: Payload, emails: string[]) {
  if (!emails.length) return {} as Record<string, number>
  const rows = await q(
    payload,
    `select lower(email) label, count(*) n from form_submissions where lower(email) = any($1) group by 1`,
    [emails.map((e) => e.toLowerCase())],
  )
  return Object.fromEntries(rows.map((r) => [String(r.label), n(r.n)]))
}
export async function getLeadSourceOptions(payload: Payload) {
  const rows = await q(
    payload,
    `select distinct source label from form_submissions where source is not null order by 1`,
  )
  return rows.map((r) => String(r.label))
}
