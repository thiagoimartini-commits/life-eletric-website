import type {
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cn } from '@/lib/utils'
import {
  formatNumber,
  formatPercent,
  PERIODS,
  STATUS,
  type Status,
  type Tone,
} from '@/lib/painel/format'
import { Reveal } from './Reveal'
import s from './ui.module.css'
// The panel's small primitives. Shared tokens only; see ui.module.css.
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className={s.header}>
      <Reveal />
      <div>
        <h1 className={s.header__title}>{title}</h1>
        {description && <p className={s.header__text}>{description}</p>}
      </div>
      {actions && <div className={s.header__actions}>{actions}</div>}
    </header>
  )
}
export function Panel({
  title,
  action,
  className,
  children,
}: {
  title?: string
  action?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section className={cn(s.panel, className)} data-reveal>
      {(title || action) && (
        <div className={s.panel__header}>
          {title && <h2 className={s.panel__title}>{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
export function Delta({
  value,
  invert,
}: {
  value: number | null
  invert?: boolean
}) {
  if (value === null) return <span className={s.delta}>sem base anterior</span>
  const good = invert ? value <= 0 : value >= 0
  return (
    <span className={cn(s.delta, good ? s['delta--up'] : s['delta--down'])}>
      {value >= 0 ? '▲' : '▼'} {formatPercent(Math.abs(value))}
      <span className={s.delta__hint}> vs. período anterior</span>
    </span>
  )
}
export function KpiCard({
  label,
  value,
  delta,
  hint,
  icon,
}: {
  label: string
  value: string
  delta?: number | null
  hint?: string
  icon?: ReactNode
}) {
  return (
    <div className={s.kpi} data-reveal>
      <div className={s.kpi__top}>
        <span className={s.kpi__label}>{label}</span>
        {icon && <span className={s.kpi__icon}>{icon}</span>}
      </div>
      <strong className={s.kpi__value}>{value}</strong>
      {delta !== undefined && <Delta value={delta} />}
      {hint && <span className={s.meta}>{hint}</span>}
    </div>
  )
}
export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={cn(s.badge, s[`badge--${tone}`])}>{children}</span>
}
export function StatusBadge({ status }: { status?: Status | null }) {
  const st = STATUS[status ?? 'new']
  return <Badge tone={st.tone}>{st.label}</Badge>
}
export function BarList({
  items,
  format = formatNumber,
  empty = 'Sem dados no período.',
}: {
  items: { label: string; n: number; href?: string }[]
  format?: (n: number) => string
  empty?: string
}) {
  if (!items.length) return <p className={s.meta}>{empty}</p>
  const max = Math.max(...items.map((i) => i.n), 1)
  return (
    <ul className={s.bars}>
      {items.map((i) => (
        <li key={i.label} className={s.bars__row}>
          <span className={s.bars__track}>
            <span
              className={s.bars__fill}
              style={{ inlineSize: `${(i.n / max) * 100}%` }}
            />
            {i.href ? (
              <a href={i.href} className={s.bars__label}>
                {i.label}
              </a>
            ) : (
              <span className={s.bars__label}>{i.label}</span>
            )}
          </span>
          <span className={s.bars__value}>{format(i.n)}</span>
        </li>
      ))}
    </ul>
  )
}
export function Empty({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <div className={s.empty}>
      <p className={s.empty__title}>{title}</p>
      {children && <p className={s.meta}>{children}</p>}
    </div>
  )
}
export function PeriodTabs({
  current,
  base,
  extra = '',
}: {
  current: number
  base: string
  extra?: string
}) {
  return (
    <nav className={s.tabs} aria-label="Período">
      {PERIODS.map(([p, label]) => (
        <a
          key={p}
          href={`${base}?p=${p}${extra}`}
          className={s.tabs__item}
          aria-current={Number(p) === current ? 'page' : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className={s.field}>
      <span className={s.field__label}>{label}</span>
      {children}
    </label>
  )
}
export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(s.control, props.className)} />
}
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(s.control, props.className)} />
}
export function Meta({ children }: { children: ReactNode }) {
  return <span className={s.meta}>{children}</span>
}
