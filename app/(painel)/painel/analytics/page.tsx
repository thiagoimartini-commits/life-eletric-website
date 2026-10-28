import { requireUser } from '@/lib/painel/auth'
import { getBreakdowns, getDaily, getKpis } from '@/lib/painel/data'
import {
  delta,
  formatDay,
  formatNumber,
  formatPercent,
  parsePeriod,
  sourceLabel,
} from '@/lib/painel/format'
import {
  BarList,
  KpiCard,
  Meta,
  PageHeader,
  Panel,
  PeriodTabs,
} from '@/components/painel/ui'
import { Chart } from '@/components/painel/Chart'
import s from '../page.module.css'
import t from './page.module.css'
export const metadata = { title: 'Analytics' }
const WEEK = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const DEVICE: Record<string, string> = {
  mobile: 'Celular',
  desktop: 'Computador',
  tablet: 'Tablet',
}
export default async function Analytics({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>
}) {
  const days = parsePeriod((await searchParams).p)
  const { payload } = await requireUser()
  const [k, daily, br] = await Promise.all([
    getKpis(payload, days),
    getDaily(payload, days),
    getBreakdowns(payload, days),
  ])
  // Conversion by origin: leads from a source ÷ sessions that landed from it.
  const leadsBy = Object.fromEntries(br.leadSources.map((i) => [i.label, i.n]))
  const bySource = br.sources.map((src) => ({
    label: src.label,
    sessions: src.n,
    leads: leadsBy[src.label] ?? 0,
    rate: src.n ? (leadsBy[src.label] ?? 0) / src.n : 0,
  }))
  const maxRate = Math.max(...bySource.map((r) => r.rate), 0) || 1
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Medido pelo próprio site, sem Google Analytics e sem cookies. Visitantes são contados uma vez por dia."
        actions={<PeriodTabs current={days} base="/painel/analytics" />}
      />
      <div className={s.kpis}>
        <KpiCard
          label="Visitantes"
          value={formatNumber(k.visitors)}
          delta={delta(k.visitors, k.visitors_prev)}
        />
        <KpiCard
          label="Sessões"
          value={formatNumber(k.sessions)}
          delta={delta(k.sessions, k.sessions_prev)}
        />
        <KpiCard
          label="Páginas vistas"
          value={formatNumber(k.views)}
          delta={delta(k.views, k.views_prev)}
        />
        <KpiCard
          label="Páginas por sessão"
          value={k.pagesPerSession.toLocaleString('pt-BR', {
            maximumFractionDigits: 1,
          })}
          delta={delta(k.pagesPerSession, k.pagesPerSession_prev)}
        />
        <KpiCard
          label="Leads"
          value={formatNumber(k.leads)}
          delta={delta(k.leads, k.leads_prev)}
        />
        <KpiCard
          label="Taxa de conversão"
          value={formatPercent(k.conversion)}
          delta={delta(k.conversion, k.conversion_prev)}
          hint="Leads ÷ visitantes"
        />
      </div>
      <div className={s.grid}>
        <Panel title="Visitas ao site" className={s.grid__wide}>
          <Chart
            name="Páginas vistas"
            extraName="Visitantes"
            ticks={6}
            points={daily.map((d) => ({
              label: formatDay(d.day),
              value: d.views,
              extra: d.visitors,
            }))}
          />
        </Panel>
        <Panel title="Origem do tráfego">
          <BarList
            items={br.sources.map((i) => ({
              ...i,
              label: sourceLabel(i.label),
            }))}
          />
        </Panel>
        <Panel title="Conversão por origem" className={s.grid__wide}>
          {bySource.length ? (
            <table className={t.table}>
              <thead>
                <tr>
                  <th>Origem</th>
                  <th>Sessões</th>
                  <th>Leads</th>
                  <th>Conversão</th>
                </tr>
              </thead>
              <tbody>
                {bySource.map((r) => (
                  <tr key={r.label}>
                    <td>{sourceLabel(r.label)}</td>
                    <td>{formatNumber(r.sessions)}</td>
                    <td>{formatNumber(r.leads)}</td>
                    <td>
                      <span className={t.rate}>
                        <span
                          className={t.rate__fill}
                          style={{ inlineSize: `${(r.rate / maxRate) * 100}%` }}
                        />
                      </span>
                      {formatPercent(r.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Meta>Sem visitas no período.</Meta>
          )}
        </Panel>
        <Panel title="Dispositivos">
          <BarList
            items={br.devices.map((i) => ({
              ...i,
              label: DEVICE[i.label] ?? i.label,
            }))}
          />
        </Panel>
        <Panel title="Páginas mais acessadas">
          <BarList items={br.pages} />
        </Panel>
        <Panel title="Sites que enviam visitas">
          <BarList
            items={br.referrers}
            empty="Nenhum site externo no período."
          />
        </Panel>
        <Panel title="Leads por origem">
          <BarList
            items={br.leadSources.map((i) => ({
              ...i,
              label: sourceLabel(i.label),
            }))}
          />
        </Panel>
        <Panel
          title="Horários de pico"
          className={s.grid__wide}
          action={<Meta>Páginas vistas por hora</Meta>}
        >
          <Chart
            variant="bars"
            name="Páginas vistas"
            ticks={6}
            points={br.hours.map((v, h) => ({ label: `${h}h`, value: v }))}
          />
        </Panel>
        <Panel title="Dias da semana">
          <Chart
            variant="bars"
            name="Páginas vistas"
            ticks={7}
            points={br.weekdays.map((v, i) => ({ label: WEEK[i], value: v }))}
          />
        </Panel>
      </div>
    </>
  )
}
