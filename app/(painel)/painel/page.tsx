import {
  CheckCircle,
  Eye,
  Funnel,
  HourglassMedium,
  Percent,
  UsersThree,
  Warning,
  WarningCircle,
  Info,
} from '@phosphor-icons/react/dist/ssr'
import { requireUser } from '@/lib/painel/auth'
import {
  getBreakdowns,
  getDaily,
  getKpis,
  getModels,
  getPipeline,
} from '@/lib/painel/data'
import {
  delta,
  formatDay,
  formatNumber,
  formatPercent,
  parsePeriod,
  sourceLabel,
  STATUS,
  timeAgo,
  TZ,
  type Status,
} from '@/lib/painel/format'
import {
  BarList,
  Empty,
  KpiCard,
  PageHeader,
  Panel,
  PeriodTabs,
  StatusBadge,
  Meta,
} from '@/components/painel/ui'
import { Chart } from '@/components/painel/Chart'
import s from './page.module.css'
export const metadata = { title: 'Dashboard' }
type Alert = {
  tone: 'warning' | 'danger' | 'info'
  text: string
  href?: string
  cta?: string
}
export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>
}) {
  const days = parsePeriod((await searchParams).p)
  const { payload, user } = await requireUser()
  const [k, daily, br, pipeline, models, recent] = await Promise.all([
    getKpis(payload, days),
    getDaily(payload, days),
    getBreakdowns(payload, days),
    getPipeline(payload),
    getModels(payload, days),
    payload.find({
      collection: 'form-submissions',
      sort: '-updatedAt',
      limit: 8,
      depth: 0,
    }),
  ])
  const alerts: Alert[] = []
  if (pipeline.stale)
    alerts.push({
      tone: 'danger',
      text: `${pipeline.stale} ${pipeline.stale === 1 ? 'lead aguarda' : 'leads aguardam'} primeiro atendimento há mais de 24 horas.`,
      href: '/painel/leads?status=new',
      cta: 'Atender agora',
    })
  const traffic = delta(k.visitors, k.visitors_prev)
  if (traffic !== null && traffic <= -0.3)
    alerts.push({
      tone: 'info',
      text: `As visitas caíram ${formatPercent(-traffic)} em relação ao período anterior.`,
      href: `/painel/analytics?p=${days}`,
      cta: 'Ver analytics',
    })
  const activity = recent.docs
    .flatMap((d) => {
      const events = [
        { at: d.createdAt, text: 'Novo contato recebido', lead: d },
      ]
      if (
        new Date(d.updatedAt).getTime() - new Date(d.createdAt).getTime() >
        60000
      )
        events.push({
          at: d.updatedAt,
          text: `Etapa: ${STATUS[d.status ?? 'new'].label}`,
          lead: d,
        })
      return events
    })
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 8)
  const now = new Date()
  const first = (user.name || '').split(' ')[0]
  const statuses = Object.keys(STATUS) as Status[]
  return (
    <>
      <PageHeader
        title={first ? `Olá, ${first}` : 'Dashboard'}
        description={`Visão geral dos últimos ${days} dias · atualizado ${now.toLocaleTimeString('pt-BR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' })}`}
        actions={<PeriodTabs current={days} base="/painel" />}
      />
      {alerts.length > 0 && (
        <ul className={s.alerts} aria-label="Alertas">
          {alerts.map((a) => (
            <li key={a.text} className={s.alert} data-tone={a.tone} data-reveal>
              {a.tone === 'danger' ? (
                <WarningCircle />
              ) : a.tone === 'warning' ? (
                <Warning />
              ) : (
                <Info />
              )}
              <span className={s.alert__text}>{a.text}</span>
              {a.href && (
                <a href={a.href} className={s.alert__link}>
                  {a.cta}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className={s.kpis}>
        <KpiCard
          label="Leads"
          value={formatNumber(k.leads)}
          delta={delta(k.leads, k.leads_prev)}
          icon={<Funnel />}
        />
        <KpiCard
          label="Visitantes"
          value={formatNumber(k.visitors)}
          delta={traffic}
          icon={<UsersThree />}
        />
        <KpiCard
          label="Taxa de conversão"
          value={formatPercent(k.conversion)}
          delta={delta(k.conversion, k.conversion_prev)}
          icon={<Percent />}
        />
        <KpiCard
          label="Aguardando atendimento"
          value={formatNumber(pipeline.by.new ?? 0)}
          hint={
            pipeline.stale
              ? `${pipeline.stale} há mais de 24 h`
              : 'Nenhum atraso'
          }
          icon={<HourglassMedium />}
        />
        <KpiCard
          label="Vendas convertidas"
          value={formatNumber(k.won)}
          delta={delta(k.won, k.won_prev)}
          icon={<CheckCircle />}
        />
        <KpiCard
          label="Páginas vistas"
          value={formatNumber(k.views)}
          delta={delta(k.views, k.views_prev)}
          icon={<Eye />}
        />
      </div>
      <div className={s.grid}>
        <Panel
          title="Visitas por dia"
          className={s['grid__wide']}
          action={<Meta>{formatNumber(k.sessions)} sessões</Meta>}
        >
          <Chart
            name="Páginas vistas"
            extraName="Visitantes"
            points={daily.map((d) => ({
              label: formatDay(d.day),
              value: d.views,
              extra: d.visitors,
            }))}
          />
        </Panel>
        <Panel title="Leads por dia">
          <Chart
            variant="bars"
            name="Leads"
            points={daily.map((d) => ({
              label: formatDay(d.day),
              value: d.leads,
            }))}
          />
        </Panel>
        <Panel
          title="Funil de atendimento"
          action={<Meta>{formatNumber(pipeline.total)} no total</Meta>}
        >
          <BarList
            empty="Nenhum contato recebido ainda."
            items={
              pipeline.total
                ? statuses.map((st) => ({
                    label: STATUS[st].label,
                    n: pipeline.by[st] ?? 0,
                    href: `/painel/leads?status=${st}`,
                  }))
                : []
            }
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
        <Panel title="Origem dos leads">
          <BarList
            items={br.leadSources.map((i) => ({
              ...i,
              label: sourceLabel(i.label),
            }))}
          />
        </Panel>
        <Panel
          title="Atividades recentes"
          className={s['grid__wide']}
          action={
            <a href="/painel/leads" className={s.more}>
              Ver todos
            </a>
          }
        >
          {activity.length ? (
            <ol className={s.feed}>
              {activity.map((e) => (
                <li key={`${e.lead.id}-${e.at}`} className={s.feed__item}>
                  <span className={s.feed__dot} aria-hidden="true" />
                  <a
                    href={`/painel/leads/${e.lead.id}`}
                    className={s.feed__name}
                  >
                    {e.lead.name}
                  </a>
                  <span className={s.feed__text}>{e.text}</span>
                  <StatusBadge status={e.lead.status} />
                  <Meta>{timeAgo(e.at)}</Meta>
                </li>
              ))}
            </ol>
          ) : (
            <Empty title="Nenhuma atividade ainda">
              Os contatos enviados pelo formulário do site aparecem aqui.
            </Empty>
          )}
        </Panel>
        <Panel title="Modelos mais procurados">
          <BarList
            items={models}
            empty="Nenhum modelo citado nos contatos do período."
          />
        </Panel>
        <Panel title="Páginas mais acessadas" className={s.grid__wide}>
          <BarList items={br.pages} />
        </Panel>
        <Panel title="Dispositivos">
          <BarList
            items={br.devices.map((i) => ({
              ...i,
              label:
                { mobile: 'Celular', desktop: 'Computador', tablet: 'Tablet' }[
                  i.label
                ] ?? i.label,
            }))}
          />
        </Panel>
      </div>
    </>
  )
}
