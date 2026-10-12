import { requireUser } from '@/lib/painel/auth'
import { leadWhere, type LeadFilters } from '@/lib/painel/leads'
import { sourceLabel, STATUS, TZ } from '@/lib/painel/format'
// CSV of the current leads filter. `;` + BOM so Excel pt-BR opens it cleanly.
export async function GET(req: Request) {
  const { payload } = await requireUser()
  const f = Object.fromEntries(new URL(req.url).searchParams) as LeadFilters
  const { docs } = await payload.find({
    collection: 'form-submissions',
    where: leadWhere(f),
    sort: '-createdAt',
    pagination: false,
    depth: 0,
  })
  // Quote everything; a leading = + - @ is neutralised against CSV injection.
  const cell = (v: unknown) =>
    `"${String(v ?? '')
      .replace(/^[=+\-@]/, "'$&")
      .replace(/"/g, '""')}"`
  const rows = [
    [
      'Recebido em',
      'Nome',
      'E-mail',
      'WhatsApp',
      'Interesse',
      'Origem',
      'Etapa',
      'Notas',
    ],
    ...docs.map((d) => [
      new Date(d.createdAt).toLocaleString('pt-BR', { timeZone: TZ }),
      d.name,
      d.email,
      d.phone,
      d.interest,
      sourceLabel(d.source),
      STATUS[d.status ?? 'new'].label,
      d.notes,
    ]),
  ]
  const day = new Date().toISOString().slice(0, 10)
  return new Response(
    '﻿' + rows.map((r) => r.map(cell).join(';')).join('\r\n'),
    {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="leads-life-eletric-${day}.csv"`,
      },
    },
  )
}
