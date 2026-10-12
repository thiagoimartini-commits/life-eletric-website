import { notFound } from 'next/navigation'
import {
  EnvelopeSimple,
  WhatsappLogo,
  ArrowLeft,
} from '@phosphor-icons/react/dist/ssr'
import { requireUser } from '@/lib/painel/auth'
import {
  formatDateTime,
  formatPhone,
  sourceLabel,
  STATUS,
  timeAgo,
  whatsappLink,
} from '@/lib/painel/format'
import { updateLead } from '../../actions'
import {
  Badge,
  Field,
  Meta,
  PageHeader,
  Panel,
  Select,
  StatusBadge,
  Textarea,
} from '@/components/painel/ui'
import { SubmitButton } from '@/components/painel/forms'
import { Button } from '@/components/ui/Button'
import s from './page.module.css'
export const metadata = { title: 'Cliente' }
export default async function Lead({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const id = Number((await params).id)
  const { payload } = await requireUser()
  const lead = Number.isInteger(id)
    ? await payload.findByID({
        collection: 'form-submissions',
        id,
        depth: 0,
        disableErrors: true,
      })
    : null
  if (!lead) notFound()
  const history = await payload.find({
    collection: 'form-submissions',
    where: {
      and: [
        { id: { not_equals: lead.id } },
        {
          or: [
            { email: { equals: lead.email } },
            { phone: { equals: lead.phone } },
          ],
        },
      ],
    },
    sort: '-createdAt',
    limit: 20,
    depth: 0,
  })
  const info: [string, React.ReactNode][] = [
    [
      'E-mail',
      <a key="e" href={`mailto:${lead.email}`}>
        {lead.email}
      </a>,
    ],
    ['WhatsApp', formatPhone(lead.phone)],
    ['Interesse', lead.interest || '—'],
    ['Origem', sourceLabel(lead.source)],
    [
      'Recebido em',
      `${formatDateTime(lead.createdAt)} (${timeAgo(lead.createdAt)})`,
    ],
    ['Última atualização', formatDateTime(lead.updatedAt)],
    ['Consentimento', lead.consent ? 'Autorizou o contato' : 'Não informado'],
  ]
  return (
    <>
      <a href="/painel/leads" className={s.back}>
        <ArrowLeft /> Clientes e leads
      </a>
      <PageHeader
        title={lead.name}
        description={<StatusBadge status={lead.status} />}
        actions={
          <>
            <Button
              href={whatsappLink(lead.phone)}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              <WhatsappLogo /> Abrir WhatsApp
            </Button>
            <Button href={`mailto:${lead.email}`} variant="secondary" size="sm">
              <EnvelopeSimple /> Enviar e-mail
            </Button>
          </>
        }
      />
      <div className={s.grid}>
        <Panel title="Dados do contato">
          <dl className={s.info}>
            {info.map(([k, v]) => (
              <div key={k} className={s.info__row}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Atendimento">
          <form action={updateLead.bind(null, lead.id)} className={s.form}>
            <Field label="Etapa">
              <Select name="status" defaultValue={lead.status ?? 'new'}>
                {Object.entries(STATUS).map(([v, st]) => (
                  <option key={v} value={v}>
                    {st.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Notas internas">
              <Textarea
                name="notes"
                defaultValue={lead.notes ?? ''}
                maxLength={5000}
                placeholder="O que foi conversado, próximos passos, modelo escolhido…"
              />
            </Field>
            <SubmitButton>Salvar atendimento</SubmitButton>
          </form>
        </Panel>
        <Panel title="Histórico do cliente" className={s.grid__full}>
          {history.docs.length ? (
            <ul className={s.history}>
              {history.docs.map((h) => (
                <li key={h.id} className={s.history__item}>
                  <a href={`/painel/leads/${h.id}`} className={s.history__link}>
                    {formatDateTime(h.createdAt)}
                  </a>
                  <span className={s.history__text}>
                    {h.interest || 'Sem interesse informado'}
                  </span>
                  <StatusBadge status={h.status} />
                </li>
              ))}
            </ul>
          ) : (
            <Meta>Primeiro contato desta pessoa com a Life Eletric.</Meta>
          )}
          {history.totalDocs > 0 && (
            <Badge tone="info">
              {history.totalDocs + 1} contatos no total, pelo mesmo e-mail ou
              telefone
            </Badge>
          )}
        </Panel>
      </div>
    </>
  )
}
