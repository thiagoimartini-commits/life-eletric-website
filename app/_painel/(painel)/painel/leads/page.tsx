import {
  DownloadSimple,
  Plus,
  MagnifyingGlass,
} from '@phosphor-icons/react/dist/ssr'
import { requireUser } from '@/lib/painel/auth'
import { getContactCounts, getLeadSourceOptions } from '@/lib/painel/data'
import { filterQuery, leadWhere, type LeadFilters } from '@/lib/painel/leads'
import {
  formatDateTime,
  formatNumber,
  formatPhone,
  sourceLabel,
  STATUS,
  timeAgo,
} from '@/lib/painel/format'
import { products } from '@/lib/catalog'
import {
  Empty,
  Field,
  Meta,
  PageHeader,
  Panel,
  Select,
  StatusBadge,
  Badge,
} from '@/components/painel/ui'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import s from './page.module.css'
export const metadata = { title: 'Clientes e leads' }
export default async function Leads({
  searchParams,
}: {
  searchParams: Promise<LeadFilters>
}) {
  const f = await searchParams
  const { payload } = await requireUser()
  const page = Math.max(1, Number(f.page) || 1)
  const [res, sources] = await Promise.all([
    payload.find({
      collection: 'form-submissions',
      where: leadWhere(f),
      sort: '-createdAt',
      limit: 25,
      page,
      depth: 0,
    }),
    getLeadSourceOptions(payload),
  ])
  const counts = await getContactCounts(
    payload,
    res.docs.map((d) => d.email),
  )
  const filtered = Boolean(f.q || f.status || f.source || f.model || f.p)
  return (
    <>
      <PageHeader
        title="Clientes e leads"
        description="Todos os contatos recebidos pelo site e cadastrados pela equipe."
        actions={
          <>
            <Button
              href={`/painel/leads/exportar?${filterQuery(f)}`}
              variant="secondary"
              size="sm"
            >
              <DownloadSimple /> Exportar CSV
            </Button>
            <Button href="/painel/leads/novo" size="sm">
              <Plus /> Novo cliente
            </Button>
          </>
        }
      />
      <Panel>
        <form className={s.filters} role="search">
          <div className={s.filters__search}>
            <Input
              id="q"
              name="q"
              label="Buscar"
              placeholder="Nome, e-mail ou telefone"
              defaultValue={f.q}
            />
          </div>
          <Field label="Etapa">
            <Select name="status" defaultValue={f.status ?? ''}>
              <option value="">Todas</option>
              {Object.entries(STATUS).map(([v, st]) => (
                <option key={v} value={v}>
                  {st.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Origem">
            <Select name="source" defaultValue={f.source ?? ''}>
              <option value="">Todas</option>
              {sources.map((v) => (
                <option key={v} value={v}>
                  {sourceLabel(v)}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Modelo de interesse">
            <Select name="model" defaultValue={f.model ?? ''}>
              <option value="">Todos</option>
              {products.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Período">
            <Select name="p" defaultValue={f.p ?? ''}>
              <option value="">Desde o início</option>
              <option value="7">Últimos 7 dias</option>
              <option value="30">Últimos 30 dias</option>
              <option value="90">Últimos 90 dias</option>
              <option value="365">Últimos 12 meses</option>
            </Select>
          </Field>
          <div className={s.filters__actions}>
            <Button type="submit" size="sm">
              <MagnifyingGlass /> Filtrar
            </Button>
            {filtered && (
              <a href="/painel/leads" className={s.clear}>
                Limpar
              </a>
            )}
          </div>
        </form>
        <Meta>
          {formatNumber(res.totalDocs)}{' '}
          {res.totalDocs === 1 ? 'contato' : 'contatos'}
          {filtered ? ' neste filtro' : ''}
        </Meta>
        {res.docs.length ? (
          <div className={s.scroller}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Interesse</th>
                  <th>Origem</th>
                  <th>Etapa</th>
                  <th>Recebido</th>
                </tr>
              </thead>
              <tbody>
                {res.docs.map((d) => {
                  const times = counts[d.email.toLowerCase()] ?? 1
                  return (
                    <tr key={d.id}>
                      <td>
                        <a
                          href={`/painel/leads/${d.id}`}
                          className={s.table__name}
                        >
                          {d.name}
                        </a>
                        <span className={s.table__meta}>
                          {formatPhone(d.phone)} · {d.email}
                        </span>
                        {times > 1 && (
                          <Badge tone="info">{times} contatos</Badge>
                        )}
                      </td>
                      <td className={s.table__clip}>{d.interest || '—'}</td>
                      <td>{sourceLabel(d.source)}</td>
                      <td>
                        <StatusBadge status={d.status} />
                      </td>
                      <td>
                        <span className={s.table__date}>
                          {formatDateTime(d.createdAt)}
                        </span>
                        <span className={s.table__meta}>
                          {timeAgo(d.createdAt)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            title={
              filtered ? 'Nenhum contato neste filtro' : 'Nenhum contato ainda'
            }
          >
            {filtered
              ? 'Ajuste os filtros ou limpe a busca.'
              : 'Os contatos do formulário do site aparecem aqui. Você também pode cadastrar um cliente manualmente.'}
          </Empty>
        )}
        {res.totalPages > 1 && (
          <nav className={s.pager} aria-label="Paginação">
            {res.hasPrevPage && (
              <a href={`?${filterQuery(f, { page: String(page - 1) })}`}>
                ← Anteriores
              </a>
            )}
            <Meta>
              Página {page} de {res.totalPages}
            </Meta>
            {res.hasNextPage && (
              <a href={`?${filterQuery(f, { page: String(page + 1) })}`}>
                Próximos →
              </a>
            )}
          </nav>
        )}
      </Panel>
    </>
  )
}
